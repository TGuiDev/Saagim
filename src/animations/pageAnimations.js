import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Estilos inline do GSAP venceriam os :hover do CSS, por isso saem ao final.
const CLEAR = 'transform,translate,rotate,scale,opacity'

function playIntro(distance) {
  gsap
    .timeline({ defaults: { ease: 'power3.out', clearProps: CLEAR } })
    .from('.diagonal-panel, .dot-overlay', { xPercent: 60, opacity: 0, duration: 0.6, stagger: 0.06 })
    .from('.topbar', { y: -20, opacity: 0, duration: 0.5 }, 0.1)
    .from(
      '.hero-letter',
      {
        y: -46 * distance,
        scale: 1.7,
        rotation: (index) => (index % 2 ? 10 : -10),
        opacity: 0,
        duration: 0.5,
        stagger: 0.045,
        ease: 'back.out(2)',
      },
      0.15,
    )
    .from('.character-stage', { x: 140 * distance, opacity: 0, duration: 0.8 }, 0.3)
    .from('.hero-sub, .hero-cta', { y: 20 * distance, opacity: 0, duration: 0.5, stagger: 0.1 }, 0.6)
}

function revealOnScroll(selector, from) {
  const elements = gsap.utils.toArray(selector)
  if (!elements.length) return

  const tweens = new Map(
    elements.map((element, index) => {
      // Transições CSS de transform brigam com o GSAP durante a entrada.
      element.classList.add('is-entering')

      return [
        element,
        gsap.from(element, {
          duration: 0.6,
          ease: 'power3.out',
          ...from(index),
          opacity: 0,
          paused: true,
          immediateRender: true,
          clearProps: CLEAR,
          onComplete: () => element.classList.remove('is-entering'),
        }),
      ]
    }),
  )

  ScrollTrigger.batch(elements, {
    start: 'top 88%',
    once: true,
    onEnter: (batch) => {
      batch.forEach((element, index) => {
        gsap.delayedCall(index * 0.09, () => tweens.get(element).play())
      })
    },
  })
}

export function setupPageAnimations(root) {
  const media = gsap.matchMedia(root)

  media.add('(prefers-reduced-motion: no-preference)', () => {
    const distance = window.matchMedia('(min-width: 768px)').matches ? 1 : 0.5

    playIntro(distance)

    revealOnScroll('.section-shell, .cta-stage', () => ({ duration: 0.4 }))
    revealOnScroll('.section-heading', () => ({ x: -36 * distance }))
    revealOnScroll('.speech-bubble-card', (index) => ({
      scale: 0.82,
      rotation: index % 2 ? 3 : -3,
      ease: 'back.out(1.8)',
    }))
    revealOnScroll('.manga-card:not(.differential-card)', () => ({ x: 44 * distance }))
    revealOnScroll('.differential-card', (index) => ({
      y: 48 * distance,
      rotation: index % 2 ? 9 : -9,
      ease: 'back.out(1.5)',
    }))
    revealOnScroll('.rule-item', () => ({ x: -28 * distance, duration: 0.45 }))
    revealOnScroll('.faq-card', () => ({ y: 28 * distance, duration: 0.5 }))

    return () => {
      root.querySelectorAll('.is-entering').forEach((element) => element.classList.remove('is-entering'))
    }
  })

  // A troca de fonte muda alturas e desloca os pontos de entrada.
  let active = true
  document.fonts?.ready.then(() => active && ScrollTrigger.refresh())

  return () => {
    active = false
    media.revert()
  }
}
