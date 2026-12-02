# O que falta no DS PGT

Comparado com o gov.br, com o que qualquer sistema acaba pedindo e consigo mesmo. São 11 componentes do gov.br sem equivalente, 8 peças de uso geral ausentes e 7 tipos de lacuna interna, levantados a partir dos 488 exemplos do catálogo.

## Contra o gov.br, a base oficial

O DS PGT é construído sobre o Design System do gov.br. Comparando os componentes que a folha de estilo do gov.br entrega com os que o catálogo da PGT cobre, 11 ficaram de fora.

| Componente do gov.br | Situação | Por que pesa |
|---|---|---|
| Avatar | ausente | Identificação visual de quem está logado e de quem assinou um ato. |
| Carrossel | ausente | Destaques que giram na página inicial. |
| Barra de cookies | ausente | Aviso de cookies. É exigência de LGPD em site público. |
| Divisor | ausente | Linha de separação entre blocos. Hoje cada tela resolve no CSS. |
| Lista | ausente | Lista de itens com ícone, texto e ação. Hoje vira tabela ou cartão. |
| Botão mágico | ausente | Botão flutuante de ação principal. |
| Menu lateral | ausente | A navegação principal do sistema. É a ausência mais pesada da lista. |
| Central de notificações | ausente | Sino com avisos acumulados. |
| Pular para o conteúdo | ausente | Atalho de teclado obrigatório em acessibilidade. Sem ele, quem navega por teclado percorre o cabeçalho inteiro em toda página. |
| Campo de etiquetas | ausente | Digitar e acumular etiquetas num campo. Usado em filtros e palavras-chave. |
| Tela de login | parcial | O cabeçalho tem a área de login, mas a tela de entrada em si não está no catálogo. |

## Contra o que todo sistema acaba pedindo

Peças que não são do gov.br mas aparecem em qualquer produto web de porte. Sem elas, cada equipe resolve do seu jeito e as telas deixam de parecer o mesmo sistema.

| O que falta | Peso | O que acontece sem isso |
|---|---|---|
| Estado vazio | alto | Nenhum componente diz o que fazer quando a lista volta sem nada. Hoje cada tela improvisa. |
| Esqueleto de carregamento | alto | Só existe o carregamento que cobre a tela inteira. Falta o aviso dentro do próprio bloco, que não trava o resto. |
| Gaveta lateral | médio | Painel que abre do lado para filtros e detalhes. Hoje tudo vira modal. |
| Modo escuro | médio | O arquivo de estilo tem uma paleta só. Não existe variável de tema escuro em lugar nenhum. |
| Gráficos | médio | Nenhuma peça de visualização de dado. Relatórios ficam na mão de cada equipe. |
| Selo de contagem | baixo | Número pequeno sobre ícone, para itens não lidos. |
| Trilha de filtros aplicados | baixo | A Tag é removível, mas não existe o padrão de mostrar junto tudo que está filtrado. |
| Linha do tempo de passos futuros | baixo | A Timeline conta o passado. Falta a visão do que ainda vai acontecer fora de um Wizard. |

## Buracos dentro do próprio sistema

Levantado componente por componente, a partir do HTML que o catálogo gera. São lacunas de documentação e de exemplo, não necessariamente de código: o componente pode suportar o estado sem ter um exemplo mostrando.

- Campo de formulário sem exemplo de erro (4): Button Clear Form, Button Search, Search, Select ButtonCampo que não mostra como a falha aparece deixa cada equipe inventar a mensagem.
- Campo de formulário sem exemplo desabilitado (1): SearchSem referência, o desabilitado sai diferente em cada tela.
- Componente que busca dado e não mostra espera (3): File Upload, Search, SelectTabela, busca e seleção que carregam do servidor precisam de um estado de espera próprio.
- Sem nenhum atributo de acessibilidade no HTML gerado (4): Card, Text, Button Back To Top, Confirm DialogPode estar certo pelo HTML nativo, mas merece conferência com leitor de tela.
- Sem propriedade visível no HTML (31): Accordion, Card, Card Function, JSON Viewer, Toast, Button Clear Form, Button Search, Calendar, File Upload, Input Mask, Input Number, Input Switch, Input Text, Input Textarea, Search, Select, App Header, Footer, Page Header, Page Redirect, Wizard, Breadcrumbs, Button Back Page, Button Back To Top, Paginator, Confirm Dialog, Tooltip, Button Group, Card Function Group, Section Details (Deprecated), Section GroupTudo chega por ligação do Angular. Documentar exige o código-fonte da biblioteca.
- Um único exemplo no catálogo (4): Button Back Page, Button Back To Top, Button Group, Section Details (Deprecated)Não dá para saber como o componente se comporta nos estados.
- Estado aberto só existe como imagem (11): Dropdown, Menu Action, Export Menu, Calendar, Select, Select Button, Confirm Dialog, Modal, Popover, Tooltip, Modal ActionsMenus e janelas foram capturados em foto porque não abrem sozinhos no catálogo estático.

## Limites deste levantamento

O que foi recebido é o catálogo renderizado, não a biblioteca. Isso define até onde dá para afirmar.

- Propriedades passadas por ligação do Angular não aparecem no HTML, então a lista de propriedades de cada componente é mínima, não completa.
- Ausência de exemplo não prova ausência de recurso. Onde está escrito que falta um estado, falta o exemplo.
- Não existe documento de regras no pacote. Tudo que está marcado como proposta foi deduzido dos exemplos e das práticas do gov.br.
- Não havia teste, nota de versão nem registro de mudanças no pacote.
