import { useLayoutEffect, useRef } from 'react'
import { gsap } from '../../utils/gsap'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

const variants = {
  rise: { y: 26, autoAlpha: 0 },
  left: { x: -34, autoAlpha: 0 },
  right: { x: 34, autoAlpha: 0 },
  scale: { scale: 0.95, autoAlpha: 0 },
  mask: { clipPath: 'inset(0 0 100% 0)', y: 14, autoAlpha: 1 },
}

export default function Reveal({
  as: Tag = 'div',
  children,
  className = '',
  delay = 0,
  variant = 'rise',
  duration = 0.85,
  ...rest
}) {
  const ref = useRef(null)
  const reduced = usePrefersReducedMotion()

  useLayoutEffect(() => {
    const node = ref.current
    if (!node || reduced) return undefined

    const from = variants[variant] ?? variants.rise

    const ctx = gsap.context(() => {
      gsap.from(node, {
        ...from,
        duration,
        delay,
        ease: variant === 'mask' ? 'power2.inOut' : 'power3.out',
        scrollTrigger: {
          trigger: node,
          start: 'top 90%',
          once: true,
        },
      })
    }, node)

    return () => ctx.revert()
  }, [reduced, delay, variant, duration])

  return (
    <Tag ref={ref} className={className} {...rest}>
      {children}
    </Tag>
  )
}
