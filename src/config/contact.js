/**
 * Coordonnées officielles — à renseigner dès qu'elles sont communiquées.
 *
 * Tant que `whatsappNumber` est vide, aucun numéro n'est affiché et le bouton
 * « Me contacter » continue de mener à la page /contact : aucune coordonnée
 * n'est inventée.
 *
 * Exemple :
 *   export const whatsappNumber = '+229 00 00 00 00'
 *   export const socials = [
 *     { label: 'LinkedIn', href: 'https://www.linkedin.com/in/...' },
 *     { label: 'Facebook', href: 'https://www.facebook.com/...' },
 *   ]
 */

export const whatsappNumber = '+229 97 66 38 99'
export const socials = [
  {
    label: 'LinkedIn',
    href: 'https://bj.linkedin.com/in/ay%C3%A9desso-aaron-challa-05827322a',
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/people/Max-Aaron-Challa/61594454671585/',
  },
]

/** Construit l'URL WhatsApp avec message prérempli, ou null si non configuré. */
export function getWhatsAppUrl(lang, message) {
  if (!whatsappNumber) return null
  const digits = whatsappNumber.replace(/\D/g, '')
  if (!digits) return null
  const text = message ?? (lang === 'en'
    ? 'Hello Ayédesso, I would like to speak with you.'
    : "Bonjour Ayédesso, je souhaite échanger avec vous.")
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`
}
