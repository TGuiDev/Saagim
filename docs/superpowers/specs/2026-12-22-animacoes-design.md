# Animações e transições do SAAGIM TWO

Status: aprovado em 2026-12-22.

## Intenção
Passar energia de anime logo de cara e levar mais gente ao Discord (leitura nossa, não contestada).

## O que muda
- **Abertura:** título entra com impacto, letra por letra; personagem desliza da lateral e depois flutua de leve.
- **Troca de tema:** a nova cor se expande em círculo a partir do botão; o personagem antigo sai e o novo entra.
- **Scroll:** balões "estouram", cards chegam em sequência já inclinados, regras aparecem uma a uma.
- **Interações:** hover dos cards e do FAQ volta a funcionar; FAQ abre e fecha suavemente; botões do Discord reagem ao mouse e ao clique.

## Limites
- Movimentos curtos, mais leves no celular, quase nenhum com `prefers-reduced-motion`.
- Textos, cores e layout ficam iguais. Nenhuma dependência nova.

## Abordagens
1. **GSAP já instalado (escolhida):** sequências e scroll sem instalar nada.
2. Só CSS: mais leve, limita a abertura e as sequências.
3. Outra biblioteca: reescrita sem ganho visível.

## Causa dos hovers quebrados
O GSAP deixa `transform` inline após a entrada, que vence o `:hover` do CSS. As entradas devem limpar os estilos inline ao terminar.

## A cargo de quem implementa
Durações, curvas e distâncias exatas.
