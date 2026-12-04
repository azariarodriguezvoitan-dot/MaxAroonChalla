import { useLayoutEffect, useRef } from 'react'
import { gsap } from '../../utils/gsap'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

/** Titre révélé mot par mot, avec masque typographique. */
export default function RevealText({
  as: Tag = 'h2',
  text,
  className = '',
  delay = 0,
  stagger = 0.035,
}) {
  const ref = useRef(null)
  const reduced = usePrefersReducedMotion()

  useLayoutEffect(() => {
    const node = ref.current
    if (!node || reduced) return undefined

    const ctx = gsap.context(() => {
      gsap.from('[data-word]', {
        yPercent: 110,
        autoAlpha: 0,
        duration: 0.9,
        delay,
        stagger,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: node,
          start: 'top 88%',
          once: true,
        },
      })
    }, node)

    return () => ctx.revert()
  }, [reduced, delay, stagger])

  return (
    <Tag ref={ref} className={className}>
      {text.split(' ').map((word, index) => (
        <span
          key={`${word}-${index}`}
          className="inline-block overflow-hidden align-bottom"
          aria-hidden="true"
        >
          <span data-word className="inline-block">
            {word}
          </span>
          {index < text.split(' ').length - 1 ? '\u00a0' : ''}
        </span>
      ))}
      <span className="sr-only">{text}</span>
    </Tag>
  )
}
