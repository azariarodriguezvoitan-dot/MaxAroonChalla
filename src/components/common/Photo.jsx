import { useLayoutEffect, useRef } from 'react'
import { gsap } from '../../utils/gsap'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

export default function Photo({
  src,
  alt,
  className = '',
  imgClassName = '',
  priority = false,
  parallax = false,
  sizes = '(max-width: 768px) 100vw, 50vw',
  ...rest
}) {
  const wrapper = useRef(null)
  const reduced = usePrefersReducedMotion()

  useLayoutEffect(() => {
    const node = wrapper.current
    if (!node || !parallax || reduced) return undefined

    const image = node.querySelector('img')
    if (!image) return undefined

    const ctx = gsap.context(() => {
      gsap.fromTo(
        image,
        { yPercent: -4, scale: 1.06 },
        {
          yPercent: 4,
          ease: 'none',
          scrollTrigger: {
            trigger: node,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8,
          },
        },
      )
    }, node)

    return () => ctx.revert()
  }, [parallax, reduced])

  const small = src.endsWith('.webp') ? src.replace(/\.webp$/, '-sm.webp') : null

  return (
    <div ref={wrapper} className={`photo ${className}`}>
      <img
        src={src}
        srcSet={small ? `${small} 800w, ${src} 1400w` : undefined}
        sizes={small ? sizes : undefined}
        alt={alt}
        className={imgClassName}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
        draggable="false"
        {...rest}
      />
    </div>
  )
}
