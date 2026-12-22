import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { faq } from '../data/content'
import { HiMiniChatBubbleOvalLeftEllipsis, HiMiniMinusSmall, HiMiniPlusSmall } from 'react-icons/hi2'

function renderAnswer(answer) {
  if (typeof answer === 'string') {
    return answer
  }

  if (Array.isArray(answer)) {
    return answer.map((part, idx) => {
      if (part.text) {
        return <span key={idx}>{part.text}</span>
      }
      if (part.channel) {
        return (
          <span key={idx} className="inline-flex items-center gap-0.5 rounded-md bg-blue-500/20 px-2 py-0.5 text-blue-400 font-mono text-sm">
            {part.channel}
          </span>
        )
      }
      return null
    })
  }

  return answer
}

function FaqItem({ item, index }) {
  const detailsRef = useRef(null)
  const bodyRef = useRef(null)

  useEffect(() => {
    const body = bodyRef.current
    return () => gsap.killTweensOf(body)
  }, [])

  const handleClick = (event) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    event.preventDefault()
    const details = detailsRef.current
    const body = bodyRef.current
    const expand = !details.hasAttribute('data-expanded')

    details.toggleAttribute('data-expanded', expand)

    if (expand && !details.open) {
      details.open = true
      gsap.set(body, { height: 0, opacity: 0 })
    }

    gsap.to(body, {
      height: expand ? 'auto' : 0,
      opacity: expand ? 1 : 0,
      duration: expand ? 0.38 : 0.28,
      ease: 'power2.out',
      overwrite: true,
      onComplete: () => {
        if (!expand) details.open = false
        gsap.set(body, { clearProps: 'height,opacity' })
        ScrollTrigger.refresh()
      },
    })
  }

  // Cobre aberturas nativas: movimento reduzido e busca na página.
  const handleToggle = () => {
    if (gsap.isTweening(bodyRef.current)) return
    detailsRef.current.toggleAttribute('data-expanded', detailsRef.current.open)
  }

  return (
    <details ref={detailsRef} onToggle={handleToggle} className="faq-card group faq-panel p-5 sm:p-6">
      <summary onClick={handleClick} className="faq-summary flex cursor-pointer list-none items-start justify-between gap-4 text-left">
        <span className="flex min-w-0 items-start gap-3">
          <span className="faq-index">0{index + 1}</span>
          <span className="faq-icon-wrap"><HiMiniChatBubbleOvalLeftEllipsis /></span>
          <span className="faq-question pt-1 text-sm font-semibold sm:text-base">{item.q}</span>
        </span>
        <span className="faq-toggle mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full">
          <HiMiniPlusSmall className="faq-plus text-xl" />
          <HiMiniMinusSmall className="faq-minus absolute text-xl" />
        </span>
      </summary>

      <div ref={bodyRef} className="overflow-hidden">
        <div className="faq-answer-wrap mt-4 pl-0 sm:pl-11">
          <p className="faq-answer text-sm">{renderAnswer(item.a)}</p>
        </div>
      </div>
    </details>
  )
}

function FaqSection() {
  return (
    <section id="faq" className="mt-10 md:mt-12">
      <div className="section-heading flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="section-kicker">よくある質問</span>
          <h2 className="section-title mt-3 font-display text-3xl theme-text sm:text-4xl md:text-5xl">FAQ</h2>
        </div>
      </div>

      <div className="faq-shell mt-5 grid gap-4 sm:mt-6">
        {faq.map((item, index) => (
          <FaqItem key={item.q} item={item} index={index} />
        ))}
      </div>
    </section>
  )
}

export default FaqSection
