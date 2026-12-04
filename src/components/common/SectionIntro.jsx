import Reveal from './Reveal'
import RevealText from './RevealText'

export default function SectionIntro({
  eyebrow,
  title,
  text,
  align = 'left',
  index,
  editorial = false,
}) {
  const centered = align === 'center'

  return (
    <div className={centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <Reveal variant="left" className={centered ? 'flex justify-center' : ''}>
        <span className="kicker">
          {index ? <span className="kicker-index">{index}</span> : null}
          <span className={editorial ? 'kicker-editorial' : ''}>{eyebrow}</span>
        </span>
      </Reveal>
      <RevealText as="h2" text={title} className="h2 mt-5 text-balance" />
      {text ? (
        <Reveal delay={0.08} className="mt-4">
          <p className={centered ? 'lead mx-auto' : 'lead'}>{text}</p>
        </Reveal>
      ) : null}
    </div>
  )
}
