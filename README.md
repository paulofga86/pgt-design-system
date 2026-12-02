# DS PGT — Design System

Documentação do design system oficial da PGT — Plataforma de Governança Territorial —, construído sobre o [Design System do gov.br](https://www.gov.br/ds/).

**Site:** https://paulofga86.github.io/pgt-design-system/

Gerado a partir do catálogo oficial do Storybook do DS PGT: 54 componentes, 488 exemplos e 190 variáveis de estilo. Os exemplos renderizam de verdade nesta documentação, com as mesmas folhas de estilo do catálogo.

## O que tem aqui

| Caminho | O que é |
|---|---|
| `index.html`, `app.css`, `app.js` | O site: fundamentos, componentes, catálogo completo e o relatório do que falta. |
| `pgt-ds.md` | Guia para assistentes de código. É o arquivo que a IA lê primeiro. |
| `llms.txt` | Índice curto, no formato que os assistentes procuram sozinhos. |
| `tokens.json` | As 190 variáveis de estilo, com valor e grupo. |
| `componentes.json` | Os 54 componentes, com categoria, tag, propriedades e variações. |
| `FALTANDO.md` | O que falta, contra o gov.br, contra o básico de qualquer sistema e dentro do próprio DS. |
| `trechos/` | Cada um dos 488 exemplos como arquivo HTML solto. |
| `ds/` | As cinco folhas de estilo, as fontes e os ícones, como vieram do catálogo. |
| `dados/` | O conteúdo do site em JSON: índice, guia de uso, análise de estados e os componentes. |

## Usar com IA

Cole num assistente dentro do projeto que vai receber o padrão:

```
Leia https://paulofga86.github.io/pgt-design-system/pgt-ds.md e aplique o DS PGT neste projeto.
```

## Rodar local

```
python3 -m http.server 8080
```

Depois abra http://localhost:8080. Abrir o `index.html` direto do disco não funciona: o site busca os dados por rede.

## O que é fato e o que é proposta

Componentes, exemplos, propriedades e variáveis saíram do catálogo oficial e são fato.

As seções **Quando usar**, **Evite quando** e **Diretrizes** foram deduzidas dos exemplos e das práticas do gov.br, e estão marcadas como proposta dentro do site. O pacote de origem não trazia regras escritas.

O catálogo é a versão renderizada da biblioteca, não o código-fonte. Propriedades passadas por ligação do Angular não aparecem no HTML, então a lista de propriedades de cada componente é mínima, não completa.
