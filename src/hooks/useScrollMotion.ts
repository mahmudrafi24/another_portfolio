import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(useGSAP, ScrollTrigger)

export function useScrollMotion() {
  useGSAP(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const opening = document.querySelector<HTMLElement>('.opening')!
      opening.classList.add('in-motion')
      const scene = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: opening, start: 'top top', end: 'bottom 20%', scrub: true },
      })
      scene.to('.portrait', { scale: 1.18, transformOrigin: '68% 35%', opacity: 0.18, duration: 1 }, 0)
        .to('.credits', { autoAlpha: 0, duration: 0.15 }, 0)
        .to('.billing', { yPercent: -35, filter: 'blur(9px)', autoAlpha: 0, duration: 0.55 }, 0)

      for (const header of gsap.utils.toArray<HTMLElement>('.section-heading')) {
        gsap.from(header.querySelectorAll('.section-kicker, h2, h2 span, p'), {
          opacity: 0, y: 34, filter: 'blur(8px)', stagger: 0.16, ease: 'power1.out',
          scrollTrigger: { trigger: header, start: 'top 95%', end: 'top 52%', scrub: true },
        })
      }
      for (const item of gsap.utils.toArray<HTMLElement>('.project-phone-grid, .skill-card, .experience-card, #contact h2')) {
        gsap.from(item, {
          y: 65, opacity: 0.15, ease: 'power1.out',
          scrollTrigger: { trigger: item, start: 'top 100%', end: 'top 65%', scrub: true },
        })
      }
      // Filtering projects changes the positions of every section below the gallery.
      const observer = new ResizeObserver(() => ScrollTrigger.refresh())
      observer.observe(document.querySelector('main')!)
      return () => {
        observer.disconnect()
        opening.classList.remove('in-motion')
      }
    })
    return () => media.revert()
  }, [])
}
