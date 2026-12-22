import mariCharacter from '../assets/MariKitagawa.png'
import riasCharacter from '../assets/RiasGremory.png'
import zeroCharacter from '../assets/ZeroTwo.png'
import luffyCharacter from '../assets/Luffy.png'
import narutoCharacter from '../assets/Naruto.png'

const heroImagesByTheme = {
  'mari-kitagawa': { src: mariCharacter, alt: 'Personagem Mari Kitagawa' },
  'rias-gremory': { src: riasCharacter, alt: 'Personagem Rias Gremory' },
  'zero-two': { src: zeroCharacter, alt: 'Personagem Zero Two' },
  luffy: { src: luffyCharacter, alt: 'Personagem Luffy' },
  naruto: { src: narutoCharacter, alt: 'Personagem Naruto' },
}

export function getHeroImage(themeId) {
  return heroImagesByTheme[themeId] ?? heroImagesByTheme['zero-two']
}

export function preloadHeroImages() {
  Object.values(heroImagesByTheme).forEach(({ src }) => {
    new Image().src = src
  })
}
