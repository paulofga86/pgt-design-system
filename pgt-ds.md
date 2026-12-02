---
name: ds-pgt
description: Design system oficial da PGT, sobre o gov.br DS. Use ao criar ou revisar telas deste sistema.
---

# DS PGT — guia para assistentes de código

O design system das telas da PGT, a Plataforma de Governança Territorial. É uma camada sobre o Design System do gov.br: o gov.br dá as classes `br-*` e as variáveis; a PGT dá os componentes Angular `ds-pgt-*`, os padrões de tela e os ajustes de cor.

Pilha: Angular 18, PrimeFlex, Font Awesome, fonte Rawline. Texto de interface sempre em português do Brasil.

Este guia foi gerado a partir do catálogo oficial do Storybook: 54 componentes e 488 exemplos.
O que está em **Propriedades** foi lido do HTML gerado e é fato. O que está em **Quando usar** e **Evite** é proposta, deduzida dos exemplos — confirme com a equipe antes de tratar como norma.

## 1. Instalar

As cinco folhas de estilo entram nesta ordem. A última redefine variáveis das anteriores, então não troque a ordem.

```html
<link rel="stylesheet" href="fonts/rawline.css">
<link rel="stylesheet" href="primeflex/primeflex.min.css">
<link rel="stylesheet" href="govbr-ds/core.min.css">
<link rel="stylesheet" href="fontawesome/all.min.css">
<link rel="stylesheet" href="ds-pgt-ui/ds-pgt-ui.css">
```

Os arquivos estão publicados em https://paulofga86.github.io/pgt-design-system/ds/ . Os componentes `ds-pgt-*` vivem na biblioteca interna da PGT e não estão neste pacote.

## 2. Regras que não mudam

1. Uma ação principal por tela. Só um botão `primary`; o resto é `secondary` ou `tertiary`.
2. Cor nunca anda sozinha. Status e erro sempre com texto ou ícone junto.
3. Todo campo tem rótulo. Visível, ou escondido só para leitor de tela. Placeholder não é rótulo.
4. Erro fica na tela, com `ds-pgt-message`. Toast some sozinho e não serve para erro que exige correção.
5. Confirmação só para o que não volta: excluir, sair sem salvar.
6. Botão diz o que faz: Salvar, Excluir registro. Nunca OK ou Sim sozinho.
7. Nenhum valor de cor, tamanho ou espaço escrito na mão. Use as variáveis.
8. Ordem das camadas é fixa: modal 1400, select 1500, confirmação 1600, aviso 1700, carregamento 1800.
9. Botão só com ícone sempre tem rótulo de acessibilidade.
10. Confira em tela estreita antes de entregar. Tabela e abas mudam de comportamento ali.

## 3. Fundamentos

### Cores

| Variável | Valor | Onde usar |
|---|---|---|
| `--color-primary-default` | #1351b4 | Marca, ação principal, links |
| `--color-primary-darken-01` | #0c326f | Fundo escuro, hover do primário |
| `--color-primary-darken-02` | #071d41 | Cabeçalho escuro, faixas |
| `--color-primary-pastel-02` | #dbe8fb | Fundo de item selecionado |
| `--color-success` | #168821 | Sucesso |
| `--color-warning` | #ffcd07 | Aviso |
| `--color-danger` | #e60000 | Erro, ação destrutiva |
| `--color-info` | #155bcb | Informação |
| `--color-secondary-01` | #fff | Fundo de superfície |
| `--color-secondary-02` | #f8f8f8 | Fundo de página |
| `--color-secondary-04` | #ccc | Bordas |
| `--color-secondary-07` | #555 | Texto secundário |
| `--color-secondary-08` | #333 | Texto principal |

Há ainda 11 cores de apoio (`--color-support-01` a `-11`) para gráficos e categorias. Não use cor de apoio para estado.

### Tipografia

Fonte `Rawline, Raleway, sans-serif`. Base `14px`. A escala sobe em `--font-size-scale-up-01` a `-07` e desce em `-down-01` a `-03`. Pesos de `--font-weight-thin` (100) a `--font-weight-black` (900); interface usa `semi-bold` (600) em rótulos e botões. Entrelinhas: `low` 1.15 para títulos, `medium` 1.45 para interface, `high` 1.85 para parágrafo longo.

### Espaço

Escala de 8 com meios passos: `--spacing-scale-half` 4px, `base` 8px, `baseh` 12px, `2x` 16px, `3x` 24px, até `10x` 80px.

### Grade

| Tela | Largura | Colunas | Respiro | Margem |
|---|---|---|---|---|
| Celular | 100% | 4 | 16px | 8px |
| Tablet | 100% | 8 | 24px | 40px |
| Computador | 1200px | 12 | 24px | 40px |
| Tela grande | 1520px | 12 | 40px | 40px |

Viradas: sm 575px, md 992px, lg 1280px, xl 1600px.

### Altura de campo

`--input-small` 32px · `--input-medium` 40px · `--input-large` 48px

## 4. Componentes

Todos são elementos Angular com prefixo `ds-pgt-`. A coluna **Propriedades** traz só o que aparece no HTML gerado; o que o Angular passa por ligação não é visível e está ausente de propósito.

### Base visual

| Peça | Tag | Para que serve | Propriedades vistas | Exemplos |
|---|---|---|---|---|
| **Icon** | `ds-pgt-icon` | Ícone do Font Awesome com tamanho, estilo, cor, largura fixa e animação. | `arialabel`, `color`, `iconstyle`, `name`, `size` | 9 |
| **Text** | `ds-pgt-text` | Componente de texto que aplica a escala tipográfica do gov.br e separa o visual do significado. | `element`, `lineheight`, `size`, `tone`, `variant`, `weight` | 12 |

### Controles

| Peça | Tag | Para que serve | Propriedades vistas | Exemplos |
|---|---|---|---|---|
| **Button** | `ds-pgt-button` | O botão do sistema, nas três hierarquias do gov.br: primário, secundário e terciário. | `ariacontrols`, `arialabel`, `fragment`, `href`, `icon`, `label`, `routerlink`, `target`, `variant` | 12 |
| **Dropdown** | `ds-pgt-dropdown` | Botão que abre uma lista curta de ações, com suporte a grupos que abrem e fecham. | `appendto`, `triggericon`, `triggerlabel`, `type` | 11 |
| **Menu Action** | `ds-pgt-menu-action` | Barra de ações que decide sozinha o que fica visível e o que vai para dentro do menu. | `titleopcoes` | 11 |

### Formulário

| Peça | Tag | Para que serve | Propriedades vistas | Exemplos |
|---|---|---|---|---|
| **Button Clear Form** | `ds-pgt-button-clear-form` | Botão pronto de limpar formulário. | — | 3 |
| **Button Search** | `ds-pgt-button-search` | Botão pronto de buscar. | — | 3 |
| **Calendar** | `ds-pgt-calendar` | Campo de data e hora com intervalo, formatos, passo de minutos e seleção só de mês e ano. | — | 17 |
| **Checkbox** | `ds-pgt-checkbox` | Caixa de marcação, com estado indeterminado e rótulo que pode ficar só para leitor de tela. | `class` | 7 |
| **File Upload** | `ds-pgt-file-upload` | Campo de envio de arquivo com tipo aceito, limite de tamanho, múltiplos e estado inválido. | — | 12 |
| **Input Mask** | `ds-pgt-input-mask` | Campo com máscara para CPF, CNPJ, telefone, códigos e afins. | — | 10 |
| **Input Number** | `ds-pgt-input-number` | Campo numérico com moeda, percentual, botões de mais e menos. | — | 10 |
| **Input Switch** | `ds-pgt-input-switch` | Chave de ligar e desligar, com estado obrigatório, erro, somente leitura e desabilitado. | — | 8 |
| **Input Text** | `ds-pgt-input-text` | Campo de texto com os tipos do HTML: e-mail, senha, busca, telefone, endereço. | — | 14 |
| **Input Textarea** | `ds-pgt-input-textarea` | Campo de texto longo com contador, limite, altura automática e conversão para maiúsculas. | — | 15 |
| **Radio Button** | `ds-pgt-radio-button` | Escolha única dentro de um grupo, com erro, obrigatório e valor numérico. | `errormessage`, `label`, `name`, `value` | 13 |
| **Search** | `ds-pgt-search` | Campo de busca com sugestões, atraso configurável e aviso de nada encontrado. | — | 11 |
| **Select** | `ds-pgt-select` | Seleção simples ou múltipla, com filtro, limpar, chips, limite e objetos customizados. | — | 19 |
| **Select Button** | `ds-pgt-select-button` | Grupo de botões que funciona como escolha, simples ou múltipla. | `arialabel`, `class`, `optiondisabled`, `optionlabel`, `optionvalue` | 5 |

### Exibição de dados

| Peça | Tag | Para que serve | Propriedades vistas | Exemplos |
|---|---|---|---|---|
| **Accordion** | `ds-pgt-accordion` | Painéis empilhados que abrem um de cada vez ou vários ao mesmo tempo. | — | 11 |
| **Card** | `ds-pgt-card` | Caixa branca com cabeçalho e rodapé opcionais para agrupar um assunto. | — | 9 |
| **Card Function** | `ds-pgt-card-function` | Cartão de atalho para uma funcionalidade, com favorito, selo de novidade e ações. | — | 14 |
| **Collapse** | `ds-pgt-collapse` | Um bloco só que abre e fecha, com variação secundária e controle externo. | `title` | 10 |
| **Export Menu** | `ds-pgt-export-menu` | Menu de exportação com os formatos do sistema e aviso de progresso. | `nomearquivo` | 6 |
| **Fieldset** | `ds-pgt-fieldset` | Moldura com legenda para agrupar campos relacionados, podendo recolher. | `legend` | 5 |
| **JSON Viewer** | `ds-pgt-json-viewer` | Visualizador de JSON com árvore que abre e fecha. | — | 9 |
| **Legend** | `ds-pgt-legend` | Legenda que explica o que cada cor ou ícone quer dizer. | `direction`, `title` | 6 |
| **Section** | `ds-pgt-section` | Seção de página com título, rótulo e ajuda, e colunas que se alinham entre si. | `class`, `id` | 10 |
| **Table** | `ds-pgt-table` | A tabela do sistema: ordenação, filtros, paginação local ou no servidor, seleção e colunas fixas. | `datakey`, `selectionmode` | 36 |
| **Tag** | `ds-pgt-tag` | Etiqueta de status, categoria ou contagem, em várias cores e densidades. | `closelabel`, `color`, `density`, `icon`, `iconarialabel`, `label`, `statusicon`, `type`, `width` | 10 |
| **Timeline** | `ds-pgt-timeline` | Linha do tempo vertical, alternada ou horizontal, com conteúdo livre em cada marco. | `align`, `layout` | 5 |

### Aviso ao usuário

| Peça | Tag | Para que serve | Propriedades vistas | Exemplos |
|---|---|---|---|---|
| **Loader** | `ds-pgt-loader` | Aviso de carregamento que cobre a tela, com mensagem e contagem de operações. | `arialabel`, `message` | 4 |
| **Message** | `ds-pgt-message` | Mensagem fixa na página, nas severidades do gov.br, com opção de fechar. | `closelabel`, `severity`, `title`, `type` | 7 |
| **Progress Bar** | `ds-pgt-progress-bar` | Barra de progresso com percentual, unidade personalizada ou modo indeterminado. | `arialabel`, `mode`, `unit` | 5 |
| **Toast** | `ds-pgt-toast` | Aviso flutuante e passageiro, com severidade, tempo configurável e fila. | — | 6 |

### Navegação

| Peça | Tag | Para que serve | Propriedades vistas | Exemplos |
|---|---|---|---|---|
| **Breadcrumbs** | `ds-pgt-breadcrumbs` | Trilha de navegação com ícones, link externo, ação e tratamento de rótulos longos. | — | 8 |
| **Button Back Page** | `ds-pgt-button-back-page` | Botão de voltar para a tela anterior. | — | 1 |
| **Button Back To Top** | `ds-pgt-button-back-to-top` | Botão flutuante que leva ao topo da página. | — | 1 |
| **Paginator** | `ds-pgt-paginator` | Paginação com escolha de quantidade por página e tratamento de lista vazia. | — | 11 |
| **Tabs** | `ds-pgt-tabs` | Abas horizontais ou verticais, que viram accordion no celular. | `value` | 6 |

### Sobreposição

| Peça | Tag | Para que serve | Propriedades vistas | Exemplos |
|---|---|---|---|---|
| **Confirm Dialog** | `ds-pgt-confirm-dialog` | Caixa de confirmação com variações de botão, largura e regras de fechamento. | — | 10 |
| **Modal** | `ds-pgt-modal` | Janela sobre a tela, com tamanhos, maximizar e controle de fechamento. | `header`, `width` | 12 |
| **Popover** | `ds-pgt-popover` | Balão ancorado a um elemento, com posição automática e conteúdo interativo. | `arialabel`, `position`, `role` | 11 |
| **Tooltip** | `ds-pgt-tooltip-story` | Dica curta ao passar o mouse ou focar, em qualquer posição, com atraso e cor própria. | — | 14 |

### Estrutura de página

| Peça | Tag | Para que serve | Propriedades vistas | Exemplos |
|---|---|---|---|---|
| **App Header** | `ds-pgt-app-header` | Cabeçalho do sistema, com identificação, busca e área de login. | — | 7 |
| **Footer** | `ds-pgt-footer` | Rodapé institucional, com variação para o período de defeso eleitoral. | — | 2 |
| **Page Header** | `ds-pgt-page-header` | Cabeçalho da página: título, subtítulos, informação de apoio e alerta. | — | 14 |
| **Page Redirect** | `ds-pgt-page-redirect` | Tela cheia de aviso: sem permissão, sessão expirada, recurso fora do ar. | — | 4 |
| **Wizard** | `ds-pgt-wizard` | Fluxo em etapas, com entrada no meio do caminho e título de etapa opcional. | — | 5 |

### Padrões

| Peça | Tag | Para que serve | Propriedades vistas | Exemplos |
|---|---|---|---|---|
| **Button Group** | `ds-pgt-button-group` | Agrupamento padrão de botões, com espaçamento e ordem definidos. | — | 1 |
| **Card Function Group** | `ds-pgt-card-function-group` | Grade de cartões de função, com fundos alternados e favoritos. | — | 10 |
| **Modal Actions** | `ds-pgt-modal-actions` | Rodapé padrão de modal: ações, ordem, e o que fecha ou não fecha a janela. | `header`, `primarybuttonicon`, `primarybuttonlabel`, `secondarybuttonicon`, `secondarybuttonlabel`, `tertiarybuttonlabel`, `width` | 7 |
| **Section Details (Deprecated)** | `ds-pgt-section-details` | Padrão antigo de seção de detalhes. Não use em tela nova. | — | 1 |
| **Section Group** | `ds-pgt-section-group` | Grupo de seções que recolhem, uma por vez ou várias, com ajuda e conteúdo dinâmico. | — | 8 |

## 5. Quando usar cada peça

### Base visual

**Icon** (`ds-pgt-icon`) — Todo ícone é decorativo ou semântico. Decorativo acompanha texto e fica escondido do leitor de tela; semântico anda sozinho e precisa de rótulo.
- Use: Reforçar o sentido de um botão ou de um status. / Alinhar listas, com a largura fixa. / Indicar carregamento, com a animação.
- Evite: Como única informação, sem texto nem rótulo. / Trocando o sentido de um ícone já conhecido. / Em tamanho pequeno demais para distinguir.

**Text** (`ds-pgt-text`) — Permite usar a aparência de um título sem ser um título no código, e o contrário. A hierarquia do documento continua certa para quem usa leitor de tela.
- Use: Títulos e textos de tela. / Quando a aparência precisa diferir da hierarquia real. / Para manter a escala sem escrever CSS.
- Evite: Escrevendo tamanho de fonte na mão. / Pulando níveis de título por motivo visual.

### Controles

**Button** (`ds-pgt-button`) — Cada tela tem uma ação principal e ela é a única em primário. O resto desce para secundário ou terciário. O rótulo diz o que vai acontecer, com verbo: Salvar, Enviar, Gerar relatório.
- Use: A ação que fecha a tarefa da tela, em primário. / Ações de apoio ao lado da principal, em secundário. / Ações discretas dentro de listas e cabeçalhos, em terciário ou só com ícone.
- Evite: Dois botões primários na mesma tela. Quem olha não sabe qual é o caminho. / Botão só com ícone sem rótulo de acessibilidade. Quem usa leitor de tela fica sem saber o que é. / Rótulo genérico como OK ou Enviar quando dá para dizer o que acontece.

**Dropdown** (`ds-pgt-dropdown`) — Serve para guardar ações que não cabem na tela sem sumir com elas. O gatilho pode ser um botão comum ou só um ícone.
- Use: Mais de três ações no mesmo lugar e espaço curto. / Ações que não são o caminho principal, mas precisam estar à mão. / Quando as ações se organizam em grupos.
- Evite: Para escolher um valor de formulário. Isso é o Select. / Para uma única ação. Um botão direto resolve. / Para navegação entre páginas. Use o menu ou as abas.

**Menu Action** (`ds-pgt-menu-action`) — Você entrega a lista de ações e o componente mostra as principais na linha e esconde as demais atrás dos três pontos. Resolve a tela estreita sem você escrever regra.
- Use: Linha de tabela ou cartão com várias ações possíveis. / A mesma tela precisa funcionar no computador e no celular. / Algumas ações só aparecem para certos perfis.
- Evite: Quando todas as ações têm o mesmo peso e cabem na tela. Botões soltos ficam mais claros. / Para ações destrutivas sozinhas, sem confirmação depois.

### Formulário

**Button Clear Form** (`ds-pgt-button-clear-form`) — Padroniza o rótulo e a posição do limpar nas telas de busca e cadastro, para não variar de tela para tela.
- Use: Ao lado do botão de buscar, em filtros. / Formulário longo onde recomeçar é comum.
- Evite: Em formulário de edição de registro existente. Limpar ali parece apagar o dado. / Sem confirmação quando o preenchimento foi demorado.

**Button Search** (`ds-pgt-button-search`) — Mesma ideia do limpar: o botão de busca sempre com o mesmo texto, ícone e posição.
- Use: Fechando uma linha de filtros. / Formulário de consulta.
- Evite: Quando a busca já acontece enquanto a pessoa digita. / Como ação principal de uma tela que não é de consulta.

**Calendar** (`ds-pgt-calendar`) — Cobre quase tudo que envolve data: data simples, data com hora, intervalo, só mês e ano. Tem estados de erro, obrigatório, somente leitura e desabilitado.
- Use: Qualquer campo de data. / Períodos de consulta, com data inicial e final. / Agendamento com hora.
- Evite: Para data que a pessoa sabe de cor, como nascimento. Um campo com máscara costuma ser mais rápido. / Sem dizer qual formato o campo espera.

**Checkbox** (`ds-pgt-checkbox`) — Para escolhas independentes entre si. O estado indeterminado serve ao item pai de uma lista parcialmente marcada.
- Use: Aceite de termos. / Vários itens selecionáveis de uma lista. / Marcar tudo no topo de uma tabela.
- Evite: Para escolha entre opções que se excluem. Isso é Radio. / Para ligar e desligar um comportamento na hora. Isso é o Switch. / Sem rótulo, visual ou de acessibilidade.

**File Upload** (`ds-pgt-file-upload`) — Diz de antemão o que aceita e quanto cabe, e avisa na hora quando o arquivo não serve.
- Use: Anexar documento a um processo. / Envio de imagem ou PDF com regra de formato. / Vários arquivos de uma vez.
- Evite: Sem dizer formato e tamanho aceitos antes de a pessoa escolher. / Sem mostrar o que já foi anexado.

**Input Mask** (`ds-pgt-input-mask`) — Guia a digitação e pode devolver o valor com ou sem a máscara, conforme o sistema do outro lado espera.
- Use: Documentos e telefones. / Códigos com formato fixo. / Qualquer campo onde o formato ajuda a não errar.
- Evite: Em campo de formato variável. / Quando a máscara impede colar um valor válido.

**Input Number** (`ds-pgt-input-number`) — Trata número como número: alinhamento, separador e limites. Os botões servem a quantidades pequenas.
- Use: Valores em reais. / Percentuais. / Quantidades, com os botões quando o número é baixo.
- Evite: Para código numérico como CEP ou matrícula. Use máscara. / Com botões quando o número pode ser alto.

**Input Switch** (`ds-pgt-input-switch`) — Liga ou desliga algo na hora. Se a mudança só vale depois de salvar, um checkbox comunica melhor.
- Use: Preferência que vale imediatamente. / Ligar um filtro ou uma notificação.
- Evite: Dentro de formulário que só aplica ao salvar. / Para aceite de termos. / Quando o rótulo não deixa claro o que é estar ligado.

**Input Text** (`ds-pgt-input-text`) — A base dos formulários. O tipo certo muda o teclado no celular e a validação do navegador.
- Use: Qualquer texto de uma linha. / E-mail, senha e URL, com o tipo correspondente. / Campo com ajuda e mensagem de erro.
- Evite: Para texto longo. Use o Textarea. / Com formato fixo. Use a máscara. / Sem rótulo visível, a não ser quando o contexto já diz tudo.

**Input Textarea** (`ds-pgt-input-textarea`) — Para texto livre. O contador precisa aparecer sempre que existir limite.
- Use: Justificativa, observação, descrição. / Campo com limite de caracteres. / Texto que cresce enquanto a pessoa escreve.
- Evite: Para resposta de uma linha. / Com limite escondido. A pessoa descobre que estourou ao tentar salvar.

**Radio Button** (`ds-pgt-radio-button`) — Mostra todas as opções ao mesmo tempo. Acima de cinco ou seis, o Select lê melhor.
- Use: Poucas opções que se excluem. / Quando comparar as opções lado a lado ajuda. / Resposta obrigatória de um formulário.
- Evite: Com muitas opções. / Para uma pergunta de sim ou não que caberia num checkbox. / Sem opção marcada de saída quando existe um padrão razoável.

**Search** (`ds-pgt-search`) — Busca enquanto a pessoa digita. O atraso evita disparar consulta a cada tecla.
- Use: Buscar dentro de uma lista grande. / Campo de pesquisa do cabeçalho. / Quando sugerir resultados acelera o caminho.
- Evite: Para filtro de poucas opções. Um Select com filtro resolve. / Sem dizer nada quando não há resultado.

**Select** (`ds-pgt-select`) — O campo de escolha mais completo do catálogo, com 19 exemplos. Funciona dentro de modal e pode se ancorar a si mesmo quando o espaço é apertado.
- Use: Escolha entre muitas opções. / Seleção múltipla com chips. / Listas que vêm do servidor.
- Evite: Com duas ou três opções. Radio ou SelectButton ficam mais rápidos. / Sem filtro quando a lista é longa. / Sem avisar quando não há nenhuma opção disponível.

**Select Button** (`ds-pgt-select-button`) — Deixa as opções à vista, no formato de botão. Bom para alternar visões.
- Use: Poucas opções curtas. / Alternar entre modos de visualização. / Filtro rápido no topo de uma lista.
- Evite: Com rótulos longos. / Com muitas opções. Vira parede de botões. / Quando a escolha dispara ação. Isso é botão.

### Exibição de dados

**Accordion** (`ds-pgt-accordion`) — Quebra uma página longa em partes que a pessoa abre quando precisa. Dá para deixar um painel aberto de saída e travar painéis que não devem fechar.
- Use: Conteúdo longo dividido em assuntos independentes. / Perguntas frequentes, detalhes de um processo, blocos opcionais de formulário. / Quando a maior parte das pessoas só vai olhar um pedaço.
- Evite: Para esconder algo que todo mundo precisa ler. / Com um painel só. Use o Collapse. / Dentro de outro accordion. Vira labirinto.

**Card** (`ds-pgt-card`) — A peça neutra de agrupamento. Cabeçalho e rodapé têm versão secundária, mais discreta, para quando o cartão não é o destaque da tela.
- Use: Agrupar um assunto que tem começo, meio e fim. / Colocar lado a lado blocos de mesmo peso. / Dar moldura a um resumo ou a um gráfico.
- Evite: Cartão dentro de cartão. / Para um parágrafo solto. A moldura não acrescenta nada. / Como substituto de tabela quando os dados se comparam entre si.

**Card Function** (`ds-pgt-card-function`) — É o cartão das telas de entrada: leva para uma função do sistema. Pode ser clicável inteiro ou ter botões próprios, marcar favorito e sinalizar o que é novo.
- Use: Página inicial ou hub que lista o que o sistema faz. / Quando a pessoa precisa marcar os atalhos que mais usa. / Para destacar função recém-lançada.
- Evite: Para conteúdo que não leva a lugar nenhum. / Misturando cartão clicável e cartão com botões no mesmo grupo. Escolha um jeito.

**Collapse** (`ds-pgt-collapse`) — Versão simples do accordion, para um trecho opcional. Dá para abrir e fechar por fora, a partir de outro botão da tela.
- Use: Detalhe que poucos vão querer ver. / Filtros avançados acima de uma lista. / Texto de ajuda que não pode roubar a atenção.
- Evite: Com vários blocos irmãos. Isso é accordion. / Para esconder erro de formulário. Erro aparece sempre.

**Export Menu** (`ds-pgt-export-menu`) — Fica no canto de listas e relatórios. Mostra carregando enquanto o arquivo é gerado e avisa quando termina.
- Use: Tabela ou relatório que a pessoa precisa levar para fora. / Quando existe mais de um formato possível. / Quando a geração demora e precisa de aviso.
- Evite: Para download de um arquivo já pronto. Um botão basta. / Sem mostrar o que está acontecendo durante a espera.

**Fieldset** (`ds-pgt-fieldset`) — Marca visual e semanticamente que aqueles campos são do mesmo assunto. Quem usa leitor de tela ouve a legenda antes de cada campo.
- Use: Grupo de campos do mesmo tema dentro de um formulário longo. / Grupos de opções, onde a pergunta precisa ser anunciada. / Partes opcionais do formulário, recolhidas de saída.
- Evite: Para um campo só. / Como caixa decorativa, sem legenda.

**JSON Viewer** (`ds-pgt-json-viewer`) — Peça de diagnóstico: mostra o conteúdo cru de um registro ou de uma integração sem quebrar a tela.
- Use: Tela técnica, log, detalhe de integração. / Suporte precisando ver o que veio da outra ponta. / Conferência de dados brutos.
- Evite: Em tela de usuário final. Traduza os dados antes. / Para dado que já cabe numa tabela.

**Legend** (`ds-pgt-legend`) — Anda junto de gráfico, tabela com status colorido ou linha do tempo. Some sozinha quando não há itens.
- Use: Sempre que a cor carrega significado. / Status de processo representados por ícone. / Gráficos com mais de uma série.
- Evite: Quando a tela já nomeia cada status por extenso. / Como único jeito de distinguir informação. A cor nunca anda sozinha.

**Section** (`ds-pgt-section`) — O bloco padrão de leitura das telas de detalhe: um título, um conjunto de pares rótulo e valor, e as colunas alinhadas mesmo quando têm quantidades diferentes de linhas.
- Use: Tela de visualização de um registro. / Resumo antes de confirmar um envio. / Quando um campo precisa de explicação curta ao lado do rótulo.
- Evite: Para dados que a pessoa edita. Isso é formulário. / Para listas comparáveis. Use tabela.

**Table** (`ds-pgt-table`) — O componente mais completo do catálogo, com 36 exemplos. Cobre desde a lista simples até carregamento sob demanda com filtro vindo do servidor.
- Use: Dados que se comparam linha a linha. / Listas que precisam de ordenação, filtro ou paginação. / Quando a pessoa seleciona itens para agir em lote.
- Evite: Para um registro só. Use Section. / Para leitura no celular sem pensar no que cada coluna vira. / Como grade de layout.

**Tag** (`ds-pgt-tag`) — Diz em uma palavra em que pé está algo. Pode ser removível quando representa um filtro aplicado.
- Use: Situação de um processo numa lista. / Categoria ou marcador de um registro. / Filtros aplicados, com o X para tirar.
- Evite: Como botão de ação. / Com frase inteira dentro. / Usando só a cor para diferenciar. O texto precisa dizer.

**Timeline** (`ds-pgt-timeline`) — Conta a história de um processo na ordem em que aconteceu. Cada marco aceita texto simples ou um cartão inteiro.
- Use: Histórico de uma solicitação ou de um processo. / Etapas já cumpridas, com data e responsável. / Trilha de auditoria.
- Evite: Para um fluxo que a pessoa ainda vai percorrer. Isso é o Wizard. / Para lista sem ordem cronológica.

### Aviso ao usuário

**Loader** (`ds-pgt-loader`) — Trava a interação enquanto algo acontece. Aguenta várias operações ao mesmo tempo e só some quando a última termina.
- Use: Envio que não pode ser interrompido. / Carregamento inicial de uma tela inteira. / Quando continuar mexendo na tela geraria erro.
- Evite: Para carregamento rápido e local. Prefira o aviso dentro do próprio bloco. / Sem mensagem dizendo o que está acontecendo.

**Message** (`ds-pgt-message`) — Fica onde o assunto está, ao contrário do toast. Serve para erro de formulário, aviso de regra e confirmação que precisa continuar na tela.
- Use: Resumo dos erros no topo de um formulário. / Aviso de prazo ou de regra que vale para a tela toda. / Resultado de uma ação que a pessoa precisa reler depois.
- Evite: Para confirmação passageira. Use o toast. / Empilhando várias mensagens da mesma severidade. / Como texto de ajuda de um campo.

**Progress Bar** (`ds-pgt-progress-bar`) — Mostra quanto falta. Quando não dá para saber, o modo indeterminado avisa que ainda está rodando.
- Use: Upload, exportação ou processamento demorado. / Etapas concluídas de um preenchimento longo. / Qualquer espera acima de alguns segundos.
- Evite: Para espera curta. / Com percentual que não corresponde ao que está acontecendo.

**Toast** (`ds-pgt-toast`) — Confirma que algo deu certo sem atrapalhar. Some sozinho, por isso nunca carrega informação que a pessoa precise reler.
- Use: Salvo com sucesso, item removido, link copiado. / Erro de rede que não impede continuar. / Aviso curto depois de uma ação.
- Evite: Para erro que exige correção. A mensagem precisa ficar na tela. / Para texto longo. / Disparando vários ao mesmo tempo pela mesma ação.

### Navegação

**Breadcrumbs** (`ds-pgt-breadcrumbs`) — Mostra o caminho até a tela atual e deixa subir um nível. Em telas profundas é o que evita a pessoa se perder.
- Use: Qualquer tela abaixo do primeiro nível. / Hierarquias de três níveis ou mais.
- Evite: Na página inicial. / Como substituto do menu. / Com a tela atual sendo link.

**Button Back Page** (`ds-pgt-button-back-page`) — Padroniza o voltar onde o navegador não basta, como depois de um fluxo com etapas.
- Use: Telas de detalhe abertas a partir de uma lista. / Fim de um fluxo em etapas.
- Evite: Como única saída da tela. / Quando voltar perde dados preenchidos e nada avisa.

**Button Back To Top** (`ds-pgt-button-back-to-top`) — Aparece em páginas longas. Pequeno detalhe que poupa rolagem.
- Use: Listas e relatórios longos. / Páginas de conteúdo extenso.
- Evite: Em tela que cabe na janela. / Cobrindo ação importante no canto.

**Paginator** (`ds-pgt-paginator`) — Fecha listas longas. Tem versão sem links numerados, para quando o total não é conhecido.
- Use: Tabelas e listas com muitos registros. / Quando a pessoa precisa escolher quantos itens ver. / Resultado de busca.
- Evite: Com poucos itens. / Sem dizer quantos resultados existem no total.

**Tabs** (`ds-pgt-tabs`) — Divide uma tela em visões paralelas. No celular, a versão accordion evita abas espremidas.
- Use: Visões diferentes do mesmo registro. / Conteúdo que não precisa ser lido em ordem.
- Evite: Para etapas com ordem. Isso é Wizard. / Com uma aba só. / Escondendo atrás de aba algo que precisa ser visto.

### Sobreposição

**Confirm Dialog** (`ds-pgt-confirm-dialog`) — Pergunta antes de algo que não dá para desfazer. O texto do botão diz a ação, não apenas Sim.
- Use: Excluir registro. / Sair sem salvar. / Qualquer ação sem volta.
- Evite: Para confirmar o que é reversível. / Com botão escrito apenas Sim ou OK. / Em sequência, uma confirmação atrás da outra.

**Modal** (`ds-pgt-modal`) — Interrompe para resolver algo pontual. Quando a tarefa é longa, uma página própria funciona melhor.
- Use: Formulário curto sem sair do contexto. / Detalhe de um item da lista. / Confirmação com conteúdo além de texto.
- Evite: Para fluxo com várias etapas. / Modal abrindo outro modal. / Sem jeito de fechar pelo teclado.

**Popover** (`ds-pgt-popover`) — Mostra conteúdo extra sem tirar a pessoa do lugar. Diferente do tooltip, aceita botões e links dentro.
- Use: Menu de ações junto do gatilho. / Explicação com link dentro. / Filtro rápido ancorado a um botão.
- Evite: Para texto curto de ajuda. Use tooltip. / Para formulário inteiro. Use modal. / Com conteúdo que precisa continuar visível.

**Tooltip** (`ds-pgt-tooltip-story`) — Complementa, nunca substitui. O conteúdo é sanitizado, então HTML colado ali não executa.
- Use: Explicar um botão só com ícone. / Dar o nome inteiro de um rótulo cortado. / Nota curta sobre um campo.
- Evite: Para informação obrigatória. / Com conteúdo clicável dentro. / Em elemento que não recebe foco pelo teclado.

### Estrutura de página

**App Header** (`ds-pgt-app-header`) — A faixa de cima de todas as telas. Tem versão com e sem busca, e trata o caso de login ou busca fora do ar.
- Use: Topo de qualquer tela do sistema. / Quando a busca é global. / Para mostrar quem está logado.
- Evite: Mudando de tela para tela. / Com mais de uma ação principal competindo.

**Footer** (`ds-pgt-footer`) — Fecha a página com a identificação do órgão. A variação eleitoral existe porque a lei muda o que pode aparecer ali.
- Use: Fim de todas as telas públicas. / Durante o defeso, na versão correspondente.
- Evite: Como lugar de navegação principal. / Com conteúdo que muda por tela.

**Page Header** (`ds-pgt-page-header`) — Diz onde a pessoa está e o que precisa saber antes de começar. O nível do título é configurável para a hierarquia ficar certa.
- Use: Topo de toda tela de conteúdo. / Quando existe aviso que vale para a tela inteira. / Quando o título precisa de contexto em uma linha.
- Evite: Repetindo o que o breadcrumb já disse. / Com alerta permanente que ninguém mais lê.

**Page Redirect** (`ds-pgt-page-redirect`) — Padroniza o beco sem saída. Explica o que houve e oferece o caminho de volta.
- Use: Acesso negado. / Sessão que caiu. / Funcionalidade indisponível no momento.
- Evite: Para erro de um campo. / Sem oferecer para onde ir depois.

**Wizard** (`ds-pgt-wizard`) — Quebra um preenchimento longo em passos. Mostra onde a pessoa está e quanto falta.
- Use: Cadastro longo. / Processo com ordem obrigatória. / Quando o rascunho é retomado do ponto onde parou.
- Evite: Para formulário curto. / Quando a ordem não importa. Use abas. / Sem deixar voltar e revisar.

### Padrões

**Button Group** (`ds-pgt-button-group`) — Resolve a ordem e a distância entre botões para não variar de tela para tela.
- Use: Rodapé de formulário. / Linha de ações no topo de uma lista.
- Evite: Com mais de três botões. / Misturando ação principal e navegação.

**Card Function Group** (`ds-pgt-card-function-group`) — Monta a tela de entrada do sistema: vários atalhos organizados em grupos, com fundo primário ou secundário por bloco.
- Use: Página inicial com os módulos do sistema. / Hub de funcionalidades por perfil.
- Evite: Com um cartão só. / Misturando fundos sem critério.

**Modal Actions** (`ds-pgt-modal-actions`) — Garante que confirmar e cancelar fiquem sempre no mesmo lugar, inclusive no modal largo.
- Use: Todo modal com mais de uma ação. / Quando uma ação precisa rodar sem fechar. / Modal informativo, só com fechar.
- Evite: Com mais de três ações. / Trocando a ordem de confirmar e cancelar entre telas.

**Section Details (Deprecated)** (`ds-pgt-section-details`) — Está no catálogo para quem precisa reconhecer o padrão em telas antigas. O substituto é a Section, junto com o Section Group.
- Use: Só para manutenção de tela que já usa.
- Evite: Em qualquer tela nova. / Ao refazer uma tela. Aproveite para trocar.
- Atenção: Marcado como descontinuado no próprio catálogo. Troque por Section ou Section Group.

**Section Group** (`ds-pgt-section-group`) — Organiza telas de detalhe compridas em blocos que a pessoa abre conforme precisa, mantendo o alinhamento das colunas.
- Use: Tela de visualização com muitos blocos. / Detalhe de processo com partes opcionais. / Quando cada bloco tem explicação própria.
- Evite: Com um bloco só. Use Section. / Escondendo o bloco mais importante da tela.

## 6. Código de exemplo

Cada exemplo do catálogo está publicado como arquivo HTML solto:

```
https://paulofga86.github.io/pgt-design-system/trechos/<componente>/<n>-<nome>.html
https://paulofga86.github.io/pgt-design-system/trechos/<componente>/index.json
```

Os nomes de componente são os da coluna da tabela acima em minúsculas com hífen, por exemplo `trechos/form-select/`, `trechos/data-display-table/`, `trechos/controls-button/`.

O HTML publicado é o que o Angular renderizou, com atributos internos do framework. Use como referência de estrutura e de classes `br-*`, não para colar sem ler.

## 7. Antes de entregar

- [ ] Uma ação principal, em `primary`, e nenhuma outra.
- [ ] Todo campo com rótulo e, quando falha, mensagem dizendo como corrigir.
- [ ] Status legível sem depender da cor.
- [ ] Botão só com ícone com rótulo de acessibilidade.
- [ ] Tela aberta estreita e ainda utilizável.
- [ ] Nenhum valor de cor, tamanho ou espaço escrito na mão.
- [ ] Ação sem volta passa por `ds-pgt-confirm-dialog`, com botão dizendo o que acontece.
- [ ] Nada de modal dentro de modal, nem accordion dentro de accordion.

## 8. O que o sistema ainda não tem

Antes de procurar um componente que não está na lista acima, leia https://paulofga86.github.io/pgt-design-system/FALTANDO.md . Faltam, entre outros: menu lateral de navegação, avatar, estado vazio, esqueleto de carregamento, gaveta lateral, barra de cookies, atalho de pular para o conteúdo, campo de etiquetas, gráficos e modo escuro. Se a tela precisar de um deles, combine a solução com a equipe em vez de inventar uma peça nova sozinho.
