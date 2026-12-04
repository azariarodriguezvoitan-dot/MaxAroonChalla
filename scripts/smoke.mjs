/**
 * Smoke test navigateur du build de production.
 * Pré requis : `npm run preview` sur http://127.0.0.1:4173
 */
import { chromium } from 'playwright-core'

const BASE = process.env.BASE_URL ?? 'http://127.0.0.1:4173'
const routes = [
  '/',
  '/a-propos',
  '/expertises',
  '/organisations',
  '/vision',
  '/contact',
  '/route-inexistante',
]

const browser = await chromium.launch({ channel: 'chrome', headless: true })
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
const problems = []

page.on('console', (message) => {
  if (message.type() === 'error') {
    const location = message.location()
    problems.push(`console: ${message.text()} @ ${location.url || 'inconnu'}`)
  }
})
page.on('pageerror', (error) => problems.push(`pageerror: ${error.message}`))
page.on('response', (response) => {
  if (response.status() >= 400) problems.push(`http ${response.status()}: ${response.url()}`)
})

async function overflow(target) {
  return target.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  )
}

const titles = new Set()
for (const route of routes) {
  const response = await page.goto(`${BASE}${route}`, { waitUntil: 'networkidle' })
  await page.waitForTimeout(900)
  const h1 = (await page.locator('h1').first().textContent().catch(() => null))?.trim()
  const title = await page.title()
  const description = await page
    .locator('meta[name="description"]')
    .getAttribute('content')
    .catch(() => null)
  const over = await overflow(page)
  if (!h1) problems.push(`${route}: aucun h1`)
  if (over > 1) problems.push(`${route}: débordement horizontal ${over}px`)
  if (route !== '/route-inexistante') titles.add(title)
  console.log(
    `✔ ${route} → ${response?.status()} | h1: ${h1?.slice(0, 42) ?? '—'} | titre: ${title.slice(0, 45)} | overflow: ${over}px | meta: ${description ? 'oui' : 'non'}`,
  )
}

if (titles.size !== routes.length - 1) {
  problems.push(`titres SEO non uniques (${titles.size} titres pour 6 pages)`)
}

// Navigation et structure de la Hero
await page.goto(`${BASE}/`, { waitUntil: 'networkidle' })
const navCount = await page.locator('header nav ul li').count()
const heroColumns = await page.locator('.hero-minimal-grid').evaluate(
  (node) => getComputedStyle(node).gridTemplateColumns.split(' ').length,
)
const nameSize = await page.locator('.hero-name-huge').evaluate(
  (node) => parseFloat(getComputedStyle(node).fontSize),
)
const portraitCount = await page.locator('.hero-portrait-large img').count()
const heroLinks = await page.locator('[data-hero="actions"] a').count()
const scene = await page.locator('.scene-layer').count()
const burgerVisible = await page.locator('[aria-controls="mobile-menu"]').isVisible()
console.log(`✔ navbar: ${navCount} liens | hamburger desktop: ${burgerVisible ? 'visuel' : 'masqué'} | hero: ${heroColumns} colonnes | nom: ${Math.round(nameSize)}px | portrait: ${portraitCount} | liens hero: ${heroLinks} | scène 3D: ${scene}`)
if (navCount < 6) problems.push(`navbar incomplète (${navCount} liens)`)
if (burgerVisible) problems.push('hamburger visible sur ordinateur')
if (heroColumns !== 2) problems.push(`hero: ${heroColumns} colonnes au lieu de 2`)
if (nameSize < 90) problems.push(`nom du hero trop petit (${Math.round(nameSize)}px)`)
if (portraitCount !== 1) problems.push('portrait monumental absent')
if (heroLinks !== 2) problems.push(`${heroLinks} liens dans le hero au lieu de 2`)
if (scene !== 1) problems.push('scène 3D persistante absente')

// Thèmes
const initialTheme = await page.evaluate(() => document.documentElement.dataset.theme)
await page.getByRole('button', { name: /changer de thème|change theme/i }).click()
const nextTheme = await page.evaluate(() => document.documentElement.dataset.theme)
console.log(`✔ thème: ${initialTheme} → ${nextTheme}`)
if (initialTheme === nextTheme) problems.push('le sélecteur de thème ne fonctionne pas')

// Langues
await page.getByRole('button', { name: /passer en anglais|switch to french/i }).click()
await page.waitForTimeout(300)
const lang = await page.evaluate(() => document.documentElement.lang)
const firstNav = await page.locator('header nav ul li').first().textContent()
console.log(`✔ langue: ${lang} | premier lien: ${firstNav?.trim()}`)
if (!['fr', 'en'].includes(lang)) problems.push(`langue invalide: ${lang}`)

// Persistance localStorage
await page.reload({ waitUntil: 'networkidle' })
const persistedTheme = await page.evaluate(() => document.documentElement.dataset.theme)
const persistedLang = await page.evaluate(() => document.documentElement.lang)
console.log(`✔ persistance: thème ${persistedTheme}, langue ${persistedLang}`)
if (persistedTheme !== nextTheme) problems.push('thème non mémorisé')
if (persistedLang !== lang) problems.push('langue non mémorisée')

// Page contact : aucun formulaire, liens et WhatsApp configurables
await page.goto(`${BASE}/contact`, { waitUntil: 'networkidle' })
const formCount = await page.locator('form').count()
const contactPanels = await page.locator('.panel').count()
const whatsappLinks = await page.locator('a[href^="https://wa.me/"]').count()
console.log(`✔ contact: ${formCount} formulaire | ${contactPanels} panneaux | ${whatsappLinks} lien(s) WhatsApp`)
if (formCount !== 0) problems.push('un formulaire est encore présent sur /contact')
if (contactPanels < 2) problems.push('la page contact ne contient pas ses deux panneaux')

// Responsive et menu mobile
for (const width of [768, 390, 320]) {
  await page.setViewportSize({ width, height: 844 })
  await page.goto(`${BASE}/`, { waitUntil: 'networkidle' })
  await page.waitForTimeout(600)
  const over = await overflow(page)
  console.log(`✔ responsive ${width}px: débordement ${over}px`)
  if (over > 1) problems.push(`débordement ${over}px à ${width}px`)
}

await page.setViewportSize({ width: 390, height: 844 })
await page.goto(`${BASE}/`, { waitUntil: 'networkidle' })
await page.getByRole('button', { name: /ouvrir le menu|open menu/i }).click()
await page.waitForTimeout(500)
const menuVisible = await page.locator('#mobile-menu a').first().isVisible()
console.log(`✔ menu mobile: ${menuVisible ? 'ouvert' : 'fermé'}`)
if (!menuVisible) problems.push('menu mobile non visible')
await page.locator('#mobile-menu a').nth(2).click()
await page.waitForTimeout(700)
console.log(`✔ navigation mobile → ${new URL(page.url()).pathname}`)

await browser.close()

if (problems.length) {
  console.error('\nErreurs détectées :')
  for (const problem of problems) console.error(` ✖ ${problem}`)
  process.exit(1)
}
console.log('\nTous les tests navigateur sont passés.')
