# Animações e transições: plano de implementação

**Spec:** docs/superpowers/specs/2026-12-22-animacoes-design.md
**Restrições:** nenhuma dependência nova; textos, cores e layout iguais; quase nenhum movimento com `prefers-reduced-motion`.
**Verificação:** script Playwright fora do repo + `npm run lint` + `npm run build`.

- [x] 1. `src/animations/pageAnimations.js`: `setupPageAnimations(root) -> cleanup`. Abertura e entradas no scroll; limpa estilos inline ao terminar. `App.jsx` só chama.
- [x] 2. Hero: letras separadas (com `aria-label`), personagem com entrada, flutuação e troca. Imagens em `src/theme/heroImages.js`, com `preloadHeroImages()` ao abrir o seletor.
- [x] 3. Tema: `setThemeId(id, origin?: {x, y})`; revelação circular via View Transitions, com fallback direto.
- [x] 4. FAQ: `FaqItem` anima a altura de `<details>`; `data-expanded` guia o visual.
- [x] 5. CSS: botões do Discord e movimento reduzido.

**Casos a conferir:** cliques rápidos no FAQ e no tema; salto por âncora não deixa conteúdo invisível; hover após a entrada; movimento reduzido; celular sem rolagem lateral.
