# brand-wrapped

Uma [Agent Skill](https://docs.claude.com/en/docs/claude-code/skills) que monta um **vídeo de retrospectiva no estilo "Wrapped"** para qualquer marca: stories verticais 1080x1920, fundos de gradiente térmico líquido, números gigantes com contagem, analogias bem-humoradas (empilhe seu produto até a altura da Torre Eiffel e do Everest), ranking, card de compartilhar e design de som completo.

Feita com [Remotion](https://www.remotion.dev). Nasceu de um vídeo real de retrospectiva de um beach club.

*Read in English: [README.md](README.md)*

## Capturas

| | | | |
|---|---|---|---|
| ![Opener](docs/screenshots/opener.jpg) | ![Number](docs/screenshots/number.jpg) | ![Scale: climb](docs/screenshots/scale-climb.jpg) | ![Scale: summit](docs/screenshots/scale-summit.jpg) |
| ![Cut](docs/screenshots/cut.jpg) | ![Ranking](docs/screenshots/ranking.jpg) | ![Share card](docs/screenshots/share.jpg) | ![Outro](docs/screenshots/outro.jpg) |

*Quadros renderizados do template com dados de exemplo (uma cafeteria fictícia).*

## O que você recebe

Diga ao seu agente "faça um Wrapped do meu negócio". Ele vai:

1. Entrevistar você sobre marca, tom de voz e canal.
2. Pedir seus números reais (vendas, visitas, pedidos...) e manter um `DATA.md` auditável.
3. Transformar totais em analogias e escrever as legendas.
4. Copiar o template Remotion, preencher `brand.ts` e `data.ts`, conferir imagens estáticas e renderizar o `wrapped.mp4`.

Cenas: abertura, número principal, cena de escala (analogias), virada, números de apoio, ranking, card de compartilhar, encerramento. Cerca de 45 segundos.

## Instalação

Claude Code (skills pessoais):

```bash
git clone https://github.com/ecardbrasil/brand-wrapped.git
cp -r brand-wrapped/skills/brand-wrapped ~/.claude/skills/
```

Para um projeto só, copie para `<projeto>/.claude/skills/`. Depois peça: *"Crie um vídeo Wrapped para a minha empresa"*.

Também dá para usar só o template:

```bash
cp -r skills/brand-wrapped/template meu-wrapped && cd meu-wrapped
npm install && npm run dev
```

Exige Node 20.19+ ou 22.13+. A renderização do Remotion usa o Chrome (baixado sozinho na primeira renderização).

## Estrutura

```
skills/brand-wrapped/
  SKILL.md                fluxo que o agente segue
  references/             design system, cenas, analogias, copy, som, adaptação de marca
  template/               projeto Remotion funcional (brand.ts + data.ts controlam tudo)
```

## Legal

- Código: MIT. Ver [LICENSE](LICENSE).
- O Remotion tem licença própria (gratuito para pessoas e equipes pequenas; os demais precisam de licença de empresa). Leia antes de uso comercial.
- Fontes e sons: ver [NOTICE.md](NOTICE.md).
- Homenagem independente a um formato. Sem afiliação com Spotify ou qualquer serviço de streaming; nenhuma marca ou asset de terceiros incluído.

## Contribuir

Issues e PRs são bem-vindos: novos tipos de cena, paletas, ícones de unidade, silhuetas de monumentos, traduções das referências.
