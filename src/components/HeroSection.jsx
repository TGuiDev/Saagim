import { useState } from 'react'
import { FaDiscord } from 'react-icons/fa'
import { getHeroImage } from '../theme/heroImages'
import { useTheme } from '../theme/useTheme'

const titleLines = ['SAAGIM', 'TWO']

const characterClass =
  'character-art -mb-22 ml-auto h-48 w-auto max-w-full object-contain drop-shadow-[8px_0_0_rgba(47,18,13,0.72)] sm:-mb-24 sm:h-96 md:-mb-15 md:h-140 md:drop-shadow-[20px_0_0_rgba(47,18,13,0.75)]'

function HeroSection() {
  const { currentTheme } = useTheme()
  const heroVisual = getHeroImage(currentTheme.id)
  const [character, setCharacter] = useState({ shown: heroVisual, leaving: null, swapped: false })

  if (character.shown !== heroVisual) {
    setCharacter({ shown: heroVisual, leaving: character.shown, swapped: true })
  }

  const clearLeaving = () => setCharacter((prev) => ({ ...prev, leaving: null }))

  return (
    <section className="hero-stage relative mt-4 overflow-hidden rounded-[1.8rem] border border-[#f6ddd2]/25 px-4 pb-8 pt-4 sm:px-6 md:rounded-[2.4rem] md:px-10 md:pb-14">
      <div className="diagonal-panel hidden sm:block" aria-hidden="true" />
      <div className="dot-overlay hidden sm:block" aria-hidden="true" />
      {/* <div className="stripe-overlay" aria-hidden="true" /> */}

      <div className="relative z-10 grid grid-cols-[1fr_0.4fr] sm:grid-cols-[1fr_0.9fr] items-end gap-1 pt-6 sm:gap-8 md:grid-cols-[1fr_0.92fr] md:gap-10 md:pt-14">
        <div className='flex flex-col space-y-2'>
          <div>
            <span className="px-2 py-1 w-min-content">Since 11/02/2023</span>
          </div>

          <h1 className="theme-text font-display text-7xl leading-[0.9] sm:text-6xl md:text-8xl" aria-label={titleLines.join(' ')}>
            {titleLines.map((line) => (
              <span key={line} className="block whitespace-nowrap" aria-hidden="true">
                {[...line].map((letter, index) => (
                  <span key={index} className="hero-letter inline-block">{letter}</span>
                ))}
              </span>
            ))}
          </h1>

          <p className="hero-sub theme-text-muted mt-2 max-w-md text-sm md:text-2xl sm:mt-6 sm:text-base">
            Esqueca o servidor generico. Aqui a cultura anime encontra comunidade ativa, eventos semanais e uma identidade visual que chega antes da mensagem.
          </p>

          <div className="hero-cta mt-3 flex flex-wrap gap-2 sm:gap-3 md:mt-9">
            <a id="entrar" href="https://discord.gg/saagimtwo" target="_blank" rel="noopener noreferrer" className="discord-btn flex items-center gap-2 bg-blue-600 text-white rounded-full px-3 py-1.5 text-[10px] font-bold transition sm:px-8 sm:py-3 sm:text-sm">
              <FaDiscord className="text-sm" />
              DISCORD
            </a>
            <a href="#diferenciais" className="hero-ghost-btn rounded-full px-3 py-1.5 text-[10px] font-bold transition sm:px-8 sm:py-3 sm:text-sm">
              VER DIFERENCIAIS
            </a>
          </div>
        </div>

        <div className="hero-panel relative z-10 flex items-end justify-end mb-10 md:mb-0">
          <div className="character-stage w-full">
            <div className="character-float">
              {character.leaving && (
                <img
                  key={`leaving-${character.leaving.src}`}
                  src={character.leaving.src}
                  alt=""
                  aria-hidden="true"
                  className={`${characterClass} character-leave`}
                  onAnimationEnd={clearLeaving}
                />
              )}
              <img
                key={character.shown.src}
                src={character.shown.src}
                alt={character.shown.alt}
                className={`${characterClass} ${character.swapped ? 'character-enter' : ''}`}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
