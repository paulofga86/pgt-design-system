/* DS PGT — documentação. Roteador por hash, dados em JSON, previews em moldura isolada. */
(function () {
  'use strict';

  var D = {};                 // dados carregados
  var cacheComp = {};         // slug -> json do componente
  var seqFrame = 0;
  var pendentes = {};         // nome da moldura -> html a injetar

  var el = document.querySelector.bind(document);
  var principal = el('#conteudo');
  var lateral = el('#lateral');

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function slugId(s) { return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''); }

  // ---------- tema ----------
  function lerTema() {
    try { return localStorage.getItem('pgt-tema'); } catch (e) { return null; }
  }
  function porTema(t) {
    document.documentElement.setAttribute('data-tema', t);
    try { localStorage.setItem('pgt-tema', t); } catch (e) {}
  }
  (function () {
    var t = lerTema();
    if (!t) t = window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'escuro' : 'claro';
    document.documentElement.setAttribute('data-tema', t);
  })();
  el('#bt-tema').addEventListener('click', function () {
    porTema(document.documentElement.getAttribute('data-tema') === 'escuro' ? 'claro' : 'escuro');
  });
  el('#bt-menu').addEventListener('click', function () {
    var aberto = lateral.classList.toggle('aberta');
    this.setAttribute('aria-expanded', aberto ? 'true' : 'false');
  });

  // ---------- moldura de preview ----------
  window.addEventListener('message', function (e) {
    var d = e.data;
    if (!d || !d.id) return;
    if (d.tipo === 'pronto-pgt' && pendentes[d.id]) {
      var f = document.getElementsByName(d.id)[0];
      if (f) f.contentWindow.postMessage({ tipo: 'html-pgt', html: pendentes[d.id] }, '*');
    }
    if (d.tipo === 'altura-pgt') {
      var fr = document.getElementsByName(d.id)[0];
      if (fr) fr.style.height = Math.max(72, Math.min(d.altura, 2400)) + 'px';
    }
  });

  function montaPalco(caixa, html) {
    var nome = 'pgt-f' + (++seqFrame);
    pendentes[nome] = html;
    var f = document.createElement('iframe');
    f.name = nome;
    f.title = 'Exemplo renderizado';
    f.setAttribute('scrolling', 'no');
    f.src = 'ds/preview.html?v=2';
    caixa.appendChild(f);
  }

  var observador = window.IntersectionObserver ? new IntersectionObserver(function (itens) {
    itens.forEach(function (i) {
      if (!i.isIntersecting) return;
      observador.unobserve(i.target);
      montaPalco(i.target, i.target.getAttribute('data-html'));
      i.target.removeAttribute('data-html');
    });
  }, { rootMargin: '400px' }) : null;

  function exemplo(v, aberto) {
    var id = 'cod-' + (++seqFrame);
    return '<div class="exemplo">' +
      '<div class="exemplo-topo"><b>' + esc(v.nome) + '</b><div class="acoes">' +
        '<button class="mini" type="button" data-cod="' + id + '" aria-pressed="false" aria-controls="' + id + '">Ver código</button>' +
        '<button class="mini" type="button" data-copiar="' + id + '">Copiar</button>' +
      '</div></div>' +
      '<div class="palco" data-palco="1" data-html="' + esc(v.html) + '"></div>' +
      (v.imagem ? '<img class="palco-img" loading="lazy" src="ds/' + esc(v.imagem) + '" alt="Estado aberto do componente ' + esc(v.nome) + '">' +
        '<p class="nota-img">Estado aberto capturado em imagem: menus e janelas não ficam abertos sozinhos na moldura acima.</p>' : '') +
      '<pre id="' + id + '" hidden>' + esc(v.codigo) + '</pre>' +
    '</div>';
  }

  function ativaPalcos(raiz) {
    raiz.querySelectorAll('[data-palco]').forEach(function (p) {
      p.removeAttribute('data-palco');
      if (observador) observador.observe(p);
      else { montaPalco(p, p.getAttribute('data-html')); p.removeAttribute('data-html'); }
    });
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-cod]');
    if (b) {
      var pre = document.getElementById(b.getAttribute('data-cod'));
      var mostrar = pre.hasAttribute('hidden');
      if (mostrar) pre.removeAttribute('hidden'); else pre.setAttribute('hidden', '');
      b.setAttribute('aria-pressed', mostrar ? 'true' : 'false');
      b.textContent = mostrar ? 'Esconder código' : 'Ver código';
      return;
    }
    var cp = e.target.closest('[data-copiar]');
    if (cp) {
      var alvo = document.getElementById(cp.getAttribute('data-copiar'));
      var txt = alvo ? alvo.textContent : cp.getAttribute('data-texto');
      copiar(txt, cp);
      return;
    }
    var ct = e.target.closest('[data-texto]');
    if (ct) copiar(ct.getAttribute('data-texto'), ct);
  });

  function copiar(txt, bt) {
    var antes = bt.textContent;
    function fim(ok) { bt.textContent = ok ? 'Copiado' : 'Não deu'; setTimeout(function () { bt.textContent = antes; }, 1600); }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(function () { fim(true); }, function () { fim(false); });
    } else {
      try {
        var t = document.createElement('textarea'); t.value = txt; document.body.appendChild(t);
        t.select(); document.execCommand('copy'); document.body.removeChild(t); fim(true);
      } catch (err) { fim(false); }
    }
  }

  // ---------- dados ----------
  function pega(url) { return fetch(url).then(function (r) { if (!r.ok) throw new Error(url); return r.json(); }); }

  function comp(slug) {
    if (cacheComp[slug]) return Promise.resolve(cacheComp[slug]);
    return pega('dados/componentes/' + slug + '.json').then(function (j) { cacheComp[slug] = j; return j; });
  }

  // ---------- navegação lateral ----------
  var ORDEM = ['Foundations', 'Controls', 'Form', 'Data Display', 'Feedback', 'Navigation', 'Overlay', 'Layout', 'Patterns'];
  var NOMECAT = {
    'Foundations': 'Base visual', 'Controls': 'Controles', 'Form': 'Formulário',
    'Data Display': 'Exibição de dados', 'Feedback': 'Aviso ao usuário', 'Navigation': 'Navegação',
    'Overlay': 'Sobreposição', 'Layout': 'Estrutura de página', 'Patterns': 'Padrões'
  };
  function cats() {
    var m = {};
    D.indice.componentes.forEach(function (c) { (m[c.categoria] = m[c.categoria] || []).push(c); });
    return ORDEM.filter(function (k) { return m[k]; }).map(function (k) { return { chave: k, nome: NOMECAT[k] || k, itens: m[k] }; });
  }

  function montaLateral(rota) {
    var h = '<h4>Começar</h4>' +
      link('#/docs', 'Visão geral', rota) +
      link('#/docs/instalacao', 'Instalação', rota) +
      link('#/docs/ia', 'Usar com IA', rota) +
      '<h4>Base</h4>' +
      link('#/docs/fundamentos', 'Fundamentos', rota) +
      link('#/docs/diretrizes', 'Diretrizes', rota) +
      '<h4>Componentes</h4>' +
      link('#/docs/componentes', 'Todos os componentes', rota);
    cats().forEach(function (g) {
      h += '<h4>' + esc(g.nome) + '</h4>';
      g.itens.forEach(function (c) {
        h += link('#/docs/componentes/' + c.slug, c.nome, rota, c.variacoes);
      });
    });
    h += '<h4>Anexos</h4>' +
      link('#/catalogo', 'Catálogo completo', rota) +
      link('#/docs/faltando', 'O que falta', rota);
    lateral.innerHTML = h;
  }
  function link(href, texto, rota, num) {
    var atual = href === '#' + rota;
    return '<a href="' + href + '"' + (atual ? ' aria-current="page"' : '') + '>' +
      '<span>' + esc(texto) + '</span>' + (num ? '<em>' + num + '</em>' : '') + '</a>';
  }

  function marcaTopo(rota) {
    document.querySelectorAll('.topo-nav a').forEach(function (a) {
      var alvo = a.getAttribute('href').slice(1);
      if (rota.indexOf(alvo) === 0 && alvo !== '/') a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  }

  function passo(ant, prox) {
    var h = '<div class="passo">';
    h += ant ? '<a href="' + ant[0] + '"><small>Anterior</small><b>' + esc(ant[1]) + '</b></a>' : '<span style="flex:1"></span>';
    h += prox ? '<a class="dir" href="' + prox[0] + '"><small>Próxima</small><b>' + esc(prox[1]) + '</b></a>' : '<span style="flex:1"></span>';
    return h + '</div>';
  }

  // ---------- páginas ----------
  function pgCapa() {
    var total = D.indice.componentes.reduce(function (a, c) { return a + c.variacoes; }, 0);
    var g = cats();
    return '<section class="heroi">' +
      '<div class="selos"><span class="selo">Design System oficial da PGT</span><span class="selo">Base gov.br DS</span><span class="selo">Angular 18</span></div>' +
      '<h1>DS PGT<br>Design System</h1>' +
      '<p>As peças, as cores e as regras das telas da PGT, documentadas a partir do catálogo oficial e prontas para outro projeto ou para um assistente de IA repetir o padrão.</p>' +
      '<div class="heroi-acoes"><a class="bt bt-primario" href="#/docs">Abrir a documentação</a>' +
      '<a class="bt bt-vazio" href="#/docs/ia">Usar com IA</a>' +
      '<a class="bt bt-vazio" href="#/catalogo">Catálogo completo</a></div>' +
      '<div class="numeros">' +
        '<div><b>' + D.indice.componentes.length + '</b><span>componentes</span></div>' +
        '<div><b>' + total + '</b><span>exemplos funcionando</span></div>' +
        '<div><b>' + Object.keys(D.tokens).length + '</b><span>variáveis de estilo</span></div>' +
        '<div><b>' + g.length + '</b><span>famílias</span></div>' +
      '</div></section>' +

      '<section class="secao-capa"><h2>Por onde começar</h2><div class="grade">' +
      cartao('#/docs/fundamentos', 'Fundamentos', 'Cores, tipografia, espaçamento, grade e camadas, direto das variáveis do sistema.') +
      cartao('#/docs/componentes', 'Componentes', D.indice.componentes.length + ' peças com exemplo funcionando, propriedades e quando usar cada uma.') +
      cartao('#/docs/ia', 'Usar com IA', 'Um endereço que o assistente lê e já sabe montar tela no padrão da PGT.') +
      cartao('#/catalogo', 'Catálogo completo', total + ' exemplos do Storybook, todos navegáveis e com o código ao lado.') +
      cartao('#/docs/faltando', 'O que falta', 'O que o gov.br oferece e ainda não existe aqui, e os buracos dentro do próprio sistema.') +
      cartao('#/docs/instalacao', 'Instalação', 'O que é preciso ter no projeto para as telas saírem iguais a estas.') +
      '</div></section>' +

      '<section class="secao-capa"><h2>As famílias</h2>' +
      '<p class="lead">Nove famílias organizam o sistema. A primeira dá a base visual; as outras resolvem um tipo de problema de tela.</p>' +
      '<div class="grade">' + g.map(function (x) {
        return cartao('#/docs/componentes', x.nome, x.itens.map(function (i) { return i.nome; }).slice(0, 5).join(', ') + (x.itens.length > 5 ? ' e mais ' + (x.itens.length - 5) : '') + '.');
      }).join('') + '</div></section>' +

      '<section class="secao-capa"><h2>Levar para outro projeto com IA</h2>' +
      '<p class="lead">Cole o pedido abaixo no Claude Code, no Cursor ou no Copilot, dentro do projeto que vai receber o padrão.</p>' +
      '<div class="prompt-ia"><code id="prompt-capa">Leia ' + base() + 'pgt-ds.md e aplique o DS PGT neste projeto: siga os fundamentos, use os componentes listados e confira a lista do fim antes de entregar.</code>' +
      '<p style="margin:12px 0 0"><button class="mini" type="button" data-copiar="prompt-capa">Copiar pedido</button></p></div>' +
      '</section>';
  }
  function base() {
    var u = location.href.split('#')[0];
    return u.replace(/index\.html$/, '');
  }
  function cartao(href, t, p) {
    return '<a class="cartao" href="' + href + '"><h3>' + esc(t) + '</h3><p>' + esc(p) + '</p></a>';
  }

  function pgVisao() {
    var total = D.indice.componentes.reduce(function (a, c) { return a + c.variacoes; }, 0);
    return '<p class="trilha">Começar</p><h1>DS PGT</h1>' +
      '<p class="lead">O design system das telas da PGT, construído sobre o Design System do gov.br. Esta documentação foi montada a partir do catálogo oficial do Storybook: ' +
      D.indice.componentes.length + ' componentes e ' + total + ' exemplos, todos renderizando de verdade nesta página.</p>' +
      '<div class="aviso"><span>⚠︎</span><div><b>Como ler esta página.</b> Propriedades e exemplos vêm do catálogo e são fato. As seções <i>Quando usar</i> e <i>Evite quando</i> são proposta de quem escreveu a documentação, e estão marcadas como tal em cada componente.</div></div>' +
      '<h2>Por onde ir</h2><div class="grade">' +
      cartao('#/docs/instalacao', 'Instalação', 'O que o projeto precisa ter para as telas saírem iguais.') +
      cartao('#/docs/ia', 'Usar com IA', 'O endereço que o assistente lê para seguir o padrão.') +
      cartao('#/docs/fundamentos', 'Fundamentos', 'Cores, tipografia, espaço, grade e camadas.') +
      cartao('#/docs/diretrizes', 'Diretrizes', 'As regras que não mudam de tela para tela.') +
      cartao('#/docs/componentes', 'Componentes', D.indice.componentes.length + ' peças, com exemplo e propriedades.') +
      cartao('#/docs/faltando', 'O que falta', 'Lacunas contra o gov.br e dentro do próprio sistema.') +
      '</div>' +
      '<h2>O que o DS PGT acrescenta ao gov.br</h2><div class="grade">' +
      ['Componentes de formulário completos|Campos com erro, obrigatório, somente leitura e desabilitado já resolvidos, incluindo máscara, número, moeda e data.',
       'Tabela com tudo dentro|Ordenação, filtro, paginação local ou no servidor e seleção, numa peça só.',
       'Padrões de tela|Rodapé de modal, grupo de botões e grupo de seções, para as telas não variarem entre si.',
       'Camadas definidas|Modal, select, confirmação, aviso e carregamento têm ordem fixa de sobreposição.',
       'Telas institucionais|Cabeçalho, rodapé com defeso eleitoral e telas de acesso negado já prontas.',
       'Texto e ícone como peça|A escala tipográfica e os ícones viram componente, em vez de CSS solto.'
      ].map(function (s) { var p = s.split('|'); return '<div class="cartao"><h3>' + esc(p[0]) + '</h3><p>' + esc(p[1]) + '</p></div>'; }).join('') +
      '</div>' + passo(null, ['#/docs/instalacao', 'Instalação']);
  }

  function pgInstalacao() {
    return '<p class="trilha">Começar</p><h1>Instalação</h1>' +
      '<p class="lead">O catálogo que originou esta documentação é um aplicativo Angular 18 com quatro folhas de estilo por baixo. Qualquer projeto que queira as mesmas telas precisa das quatro, nesta ordem.</p>' +
      '<h2>As quatro camadas de estilo</h2>' +
      '<table class="tab"><thead><tr><th>Ordem</th><th>Camada</th><th>O que entrega</th></tr></thead><tbody>' +
      '<tr><td>1</td><td><code>fonts/rawline.css</code></td><td>A fonte Rawline, oficial do gov.br.</td></tr>' +
      '<tr><td>2</td><td><code>primeflex.min.css</code></td><td>As classes de grade e espaçamento usadas nos exemplos.</td></tr>' +
      '<tr><td>3</td><td><code>govbr-ds/core.min.css</code></td><td>Os componentes do gov.br: botão, campo, tabela, modal e os demais.</td></tr>' +
      '<tr><td>4</td><td><code>fontawesome/all.min.css</code></td><td>Os ícones.</td></tr>' +
      '<tr><td>5</td><td><code>ds-pgt-ui/ds-pgt-ui.css</code></td><td>As variáveis da PGT e os ajustes próprios. Precisa vir por último.</td></tr>' +
      '</tbody></table>' +
      '<div class="aviso"><span>⚠︎</span><div><b>Sem a ordem, a tela sai errada.</b> O arquivo da PGT redefine variáveis do gov.br; carregado antes, não tem efeito.</div></div>' +
      '<h2>Arquivos prontos para baixar</h2>' +
      '<p>As cinco folhas de estilo, as fontes e os ícones estão publicados junto desta documentação, exatamente como vieram do catálogo oficial.</p>' +
      '<div class="comando"><span>$</span>curl -O ' + base() + 'ds/ds-pgt-ui/ds-pgt-ui.css<button class="mini" type="button" data-texto="curl -O ' + base() + 'ds/ds-pgt-ui/ds-pgt-ui.css">Copiar</button></div>' +
      '<h2>Os componentes</h2>' +
      '<p>Os componentes são elementos Angular com o prefixo <code>ds-pgt-</code> e vivem na biblioteca interna da PGT. Esta documentação mostra como cada um se comporta e quais propriedades aparecem no HTML gerado, mas não publica o código-fonte da biblioteca.</p>' +
      '<div class="aviso"><span>⚠︎</span><div><b>Limite conhecido.</b> O pacote recebido é o catálogo renderizado. Propriedades passadas por ligação do Angular não aparecem no HTML, então a lista de propriedades de cada componente é o que deu para confirmar, não a assinatura completa.</div></div>' +
      passo(['#/docs', 'Visão geral'], ['#/docs/ia', 'Usar com IA']);
  }

  function pgIA() {
    var b = base();
    return '<p class="trilha">Para assistentes de código</p><h1>Usar com IA</h1>' +
      '<p class="lead">Um endereço, e o assistente já sabe as cores, as peças e as regras da PGT. Serve para Claude Code, Cursor, Copilot e qualquer outro que leia a web.</p>' +
      '<h2>O jeito mais rápido</h2>' +
      '<p>Cole este pedido dentro do projeto que vai receber o padrão.</p>' +
      '<div class="prompt-ia"><code id="prompt-ia">Leia ' + b + 'pgt-ds.md e aplique o DS PGT neste projeto. Use os componentes e os tokens listados, siga as regras e confira a lista do fim antes de entregar.</code>' +
      '<p style="margin:12px 0 0"><button class="mini" type="button" data-copiar="prompt-ia">Copiar pedido</button></p></div>' +
      '<h2>Deixar o guia dentro do projeto</h2>' +
      '<p>Assim o assistente consulta sem você precisar pedir toda vez. Baixe o guia e cite o arquivo nas instruções do projeto.</p>' +
      '<div class="comando"><span>$</span>curl -o docs/pgt-ds.md ' + b + 'pgt-ds.md<button class="mini" type="button" data-texto="curl -o docs/pgt-ds.md ' + b + 'pgt-ds.md">Copiar</button></div>' +
      '<p style="margin-top:10px">No Claude Code, aponte para ele no <code>CLAUDE.md</code> da raiz. No Cursor e no Copilot, cite o mesmo arquivo em <code>AGENTS.md</code> ou <code>.github/copilot-instructions.md</code>.</p>' +
      '<h2>Os arquivos que a máquina lê</h2>' +
      '<table class="tab"><thead><tr><th>Arquivo</th><th>O que tem dentro</th></tr></thead><tbody>' +
      '<tr><td><a href="pgt-ds.md">pgt-ds.md</a></td><td>O guia inteiro: regras, cores, lista de componentes e checagem final. É o primeiro a ler.</td></tr>' +
      '<tr><td><a href="llms.txt">llms.txt</a></td><td>Índice curto, no formato que os assistentes procuram sozinhos.</td></tr>' +
      '<tr><td><a href="tokens.json">tokens.json</a></td><td>As ' + Object.keys(D.tokens).length + ' variáveis de estilo com valor e grupo, prontas para gerar tema.</td></tr>' +
      '<tr><td><a href="componentes.json">componentes.json</a></td><td>Os ' + D.indice.componentes.length + ' componentes com categoria, propriedades e nomes das variações.</td></tr>' +
      '<tr><td><a href="dados/analise.json">analise.json</a></td><td>Estados e acessibilidade observados em cada componente.</td></tr>' +
      '<tr><td><code>trechos/&lt;componente&gt;/&lt;n&gt;.html</code></td><td>Cada um dos ' + D.indice.componentes.reduce(function (a, c) { return a + c.variacoes; }, 0) + ' exemplos como arquivo solto, para colar direto.</td></tr>' +
      '</tbody></table>' +
      passo(['#/docs/instalacao', 'Instalação'], ['#/docs/fundamentos', 'Fundamentos']);
  }

  function grupoTokens(g) {
    return Object.keys(D.tokens).filter(function (k) { return D.tokens[k].grupo === g; });
  }
  function chapas(nomes) {
    return '<div class="amostras">' + nomes.map(function (k) {
      var v = D.tokens[k].valor;
      return '<div class="amostra"><div class="chapa" style="background:' + v + '"></div>' +
        '<div class="dados"><b>' + esc(v) + '</b><code>' + esc(k) + '</code></div></div>';
    }).join('') + '</div>';
  }

  function pgFundamentos() {
    var t = D.tokens;
    var tam = grupoTokens('tamanho-texto').sort(function (a, b) { return parseFloat(t[a].valor) - parseFloat(t[b].valor); });
    var esp = grupoTokens('espacamento').sort(function (a, b) { return parseFloat(t[a].valor) - parseFloat(t[b].valor); });
    var pesos = grupoTokens('peso-texto');
    return '<p class="trilha">Base</p><h1>Fundamentos</h1>' +
      '<p class="lead">Tudo o que vem a seguir foi lido do arquivo de estilo da PGT. São ' + Object.keys(t).length + ' variáveis: cores, tamanhos, espaços, grade e ordem das camadas.</p>' +
      '<h2 id="cores">Cores</h2>' +
      '<h3>Azul institucional</h3><p>A cor que carrega a marca. O tom padrão é o do gov.br; os escuros servem a fundos e cabeçalhos, e os claros a estados de seleção.</p>' +
      chapas(grupoTokens('cor-primaria')) +
      '<h3>Neutros</h3><p>Nove degraus do branco ao preto. Fundo de página, bordas, texto secundário e texto principal saem todos daqui.</p>' +
      chapas(grupoTokens('cor-neutra')) +
      '<h3>Estados</h3><p>Sucesso, aviso, erro e informação. A cor nunca anda sozinha: sempre acompanha texto ou ícone.</p>' +
      chapas(grupoTokens('cor-estado')) +
      '<h3>Apoio</h3><p>Onze cores para gráficos, categorias e marcadores. Não use para estado.</p>' +
      chapas(grupoTokens('cor-apoio')) +
      '<h2 id="tipografia">Tipografia</h2>' +
      '<p>Fonte <b>' + esc(t['--font-family-base'].valor) + '</b>. A base é ' + esc(t['--font-size-scale-base'].valor) + ', e a escala sobe e desce a partir dela.</p>' +
      '<div class="escala">' + tam.map(function (k) {
        return '<div class="linha"><code>' + esc(k) + '</code><span style="font-size:' + t[k].valor + '">' + esc(t[k].valor) + ' · Plataforma de Governança Territorial</span></div>';
      }).join('') + '</div>' +
      '<h3>Pesos</h3><div class="escala">' + pesos.map(function (k) {
        return '<div class="linha"><code>' + esc(k) + '</code><span style="font-weight:' + t[k].valor + '">' + esc(t[k].valor) + ' · Texto de exemplo</span></div>';
      }).join('') + '</div>' +
      '<h3>Entrelinhas</h3><table class="tab"><thead><tr><th>Variável</th><th>Valor</th><th>Onde cabe</th></tr></thead><tbody>' +
      '<tr><td><code>--font-line-height-low</code></td><td>' + esc(t['--font-line-height-low'].valor) + '</td><td>Títulos e números grandes.</td></tr>' +
      '<tr><td><code>--font-line-height-medium</code></td><td>' + esc(t['--font-line-height-medium'].valor) + '</td><td>Texto de interface, rótulos e botões.</td></tr>' +
      '<tr><td><code>--font-line-height-high</code></td><td>' + esc(t['--font-line-height-high'].valor) + '</td><td>Parágrafos longos de leitura.</td></tr>' +
      '</tbody></table>' +
      '<h2 id="espaco">Espaçamento</h2>' +
      '<p>Escala em múltiplos de 8, com meios passos. Use a variável, nunca o número solto.</p>' +
      '<div class="barras">' + esp.map(function (k) {
        return '<div class="b"><code>' + esc(k) + '</code><i style="width:' + t[k].valor + '"></i><span>' + esc(t[k].valor) + '</span></div>';
      }).join('') + '</div>' +
      '<h2 id="grade">Grade</h2>' +
      '<table class="tab"><thead><tr><th>Tela</th><th>Largura máxima</th><th>Colunas</th><th>Respiro</th><th>Margem</th></tr></thead><tbody>' +
      ['portrait|Celular', 'tablet|Tablet', 'desktop|Computador', 'tv|Tela grande'].map(function (s) {
        var p = s.split('|'), k = p[0];
        return '<tr><td>' + p[1] + '</td><td>' + esc(t['--grid-' + k + '-maxwidth'].valor) + '</td><td>' + esc(t['--grid-' + k + '-columns'].valor) + '</td><td>' + esc(t['--grid-' + k + '-gutter'].valor) + '</td><td>' + esc(t['--grid-' + k + '-margin'].valor) + '</td></tr>';
      }).join('') + '</tbody></table>' +
      '<h3>Pontos de virada</h3><table class="tab"><thead><tr><th>Nome</th><th>A partir de</th></tr></thead><tbody>' +
      ['xs', 'sm', 'md', 'lg', 'xl'].map(function (k) {
        return '<tr><td><code>--grid-breakpoint-' + k + '</code></td><td>' + esc(t['--grid-breakpoint-' + k].valor) + '</td></tr>';
      }).join('') + '</tbody></table>' +
      '<h2 id="camadas">Ordem das camadas</h2>' +
      '<p>Quando duas coisas se sobrepõem, esta é a ordem. O carregamento cobre tudo, inclusive o aviso.</p>' +
      '<table class="tab"><thead><tr><th>Camada</th><th>Valor</th></tr></thead><tbody>' +
      grupoTokens('camada').sort(function (a, b) { return parseInt(t[a].valor) - parseInt(t[b].valor); }).map(function (k) {
        return '<tr><td><code>' + esc(k) + '</code></td><td>' + esc(t[k].valor) + '</td></tr>';
      }).join('') + '</tbody></table>' +
      '<h2 id="campos">Altura dos campos</h2>' +
      '<table class="tab"><thead><tr><th>Tamanho</th><th>Altura</th></tr></thead><tbody>' +
      grupoTokens('altura-campo').map(function (k) {
        return '<tr><td><code>' + esc(k) + '</code></td><td>' + esc(t[k].valor) + '</td></tr>';
      }).join('') + '</tbody></table>' +
      '<h2 id="icones">Tamanho dos ícones</h2>' +
      '<table class="tab"><thead><tr><th>Variável</th><th>Valor</th></tr></thead><tbody>' +
      grupoTokens('tamanho-icone').sort(function (a, b) { return parseInt(t[a].valor) - parseInt(t[b].valor); }).map(function (k) {
        return '<tr><td><code>' + esc(k) + '</code></td><td>' + esc(t[k].valor) + '</td></tr>';
      }).join('') + '</tbody></table>' +
      passo(['#/docs/ia', 'Usar com IA'], ['#/docs/diretrizes', 'Diretrizes']);
  }

  function pgDiretrizes() {
    var regras = [
      ['Uma ação principal por tela', 'Só um botão primário. As outras ações descem para secundário ou terciário. Sem isso, ninguém sabe qual é o caminho.'],
      ['Cor nunca anda sozinha', 'Status, erro e sucesso precisam de texto ou ícone junto. Quem não distingue cor continua entendendo a tela.'],
      ['Todo campo tem rótulo', 'Visível, ou escondido só para leitor de tela quando o contexto já diz. Placeholder não é rótulo: some quando a pessoa digita.'],
      ['Erro fica na tela', 'Mensagem de erro usa Message, perto do campo ou no topo do formulário. Toast some sozinho e não serve para isso.'],
      ['Confirmação só para o que não volta', 'Excluir e sair sem salvar pedem confirmação. O resto, não. Confirmação demais vira clique automático.'],
      ['Botão diz o que faz', 'Salvar, Enviar, Excluir registro. Não OK, não Sim.'],
      ['Nada de tamanho na mão', 'Use as variáveis de espaço, tamanho e cor. Número solto no CSS quebra o dia em que o tema mudar.'],
      ['Ordem das camadas é fixa', 'Modal, select, confirmação, aviso, carregamento. Não invente z-index.'],
      ['Ícone sozinho precisa de nome', 'Botão só com ícone sempre tem rótulo de acessibilidade.'],
      ['Tela estreita é regra, não exceção', 'Confira em celular antes de entregar. Tabela e abas têm comportamento próprio ali.']
    ];
    return '<p class="trilha">Base</p><h1>Diretrizes</h1>' +
      '<p class="lead">As regras que valem em qualquer tela da PGT.</p>' +
      '<div class="aviso"><span>⚠︎</span><div><b>Proposta, não norma.</b> O pacote recebido traz os componentes, não um documento de regras. Esta lista foi escrita a partir do que o catálogo mostra e das práticas do gov.br. Revise com a equipe antes de tratar como oficial.</div></div>' +
      '<table class="tab"><thead><tr><th style="width:30%">Regra</th><th>Por quê</th></tr></thead><tbody>' +
      regras.map(function (r) { return '<tr><td><b>' + esc(r[0]) + '</b></td><td>' + esc(r[1]) + '</td></tr>'; }).join('') +
      '</tbody></table>' +
      '<h2>Antes de entregar uma tela</h2>' +
      '<div class="lista-boa"><h3>Checagem rápida</h3><ul>' +
      ['Uma ação principal, e ela é a única em primário.',
       'Todo campo com rótulo e, quando falha, mensagem dizendo como corrigir.',
       'Status legível sem depender da cor.',
       'Botão só com ícone tem rótulo de acessibilidade.',
       'A tela foi aberta estreita e continua utilizável.',
       'Espaços e cores saem das variáveis, não de números soltos.',
       'Ação sem volta passa por confirmação, e o botão diz o que vai acontecer.'
      ].map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') + '</ul></div>' +
      passo(['#/docs/fundamentos', 'Fundamentos'], ['#/docs/componentes', 'Componentes']);
  }

  function pgComponentes() {
    var h = '<p class="trilha">Componentes</p><h1>Componentes</h1>' +
      '<p class="lead">' + D.indice.componentes.length + ' peças, organizadas em ' + cats().length + ' famílias. Cada uma tem exemplo funcionando, propriedades confirmadas e proposta de uso.</p>';
    cats().forEach(function (g) {
      h += '<h2 id="' + slugId(g.nome) + '">' + esc(g.nome) + '</h2><div class="grade">' +
        g.itens.map(function (c) {
          var gu = D.guia[c.slug] || {};
          return '<a class="cartao" href="#/docs/componentes/' + c.slug + '"><h3>' + esc(c.nome) + '</h3>' +
            '<p>' + esc(gu.resumo || '') + '</p>' +
            '<span class="selo">' + c.variacoes + ' exemplos</span></a>';
        }).join('') + '</div>';
    });
    return h + passo(['#/docs/diretrizes', 'Diretrizes'], ['#/catalogo', 'Catálogo completo']);
  }

  function vizinhos(slug) {
    var lista = [];
    cats().forEach(function (g) { g.itens.forEach(function (c) { lista.push(c); }); });
    var i = lista.findIndex(function (c) { return c.slug === slug; });
    return [
      i > 0 ? ['#/docs/componentes/' + lista[i - 1].slug, lista[i - 1].nome] : ['#/docs/componentes', 'Componentes'],
      i >= 0 && i < lista.length - 1 ? ['#/docs/componentes/' + lista[i + 1].slug, lista[i + 1].nome] : ['#/catalogo', 'Catálogo completo']
    ];
  }

  function pgComponente(slug) {
    return comp(slug).then(function (c) {
      var gu = D.guia[slug] || {};
      var an = (D.analise.componentes || []).filter(function (a) { return a.slug === slug; })[0] || {};
      var props = Object.keys(c.propriedades || {});
      var destaque = c.variacoes.filter(function (v) { return v.nome !== 'Playground'; }).slice(0, 6);
      if (!destaque.length) destaque = c.variacoes.slice(0, 3);
      var v = vizinhos(slug);
      var h = '<p class="trilha">' + esc(NOMECAT[c.categoria] || c.categoria) + '</p><h1>' + esc(c.nome) + '</h1>' +
        '<p class="lead">' + esc(gu.resumo || '') + '</p>' +
        '<div class="selos"><span class="selo selo-tinta">&lt;' + esc(c.tag) + '&gt;</span>' +
        '<span class="selo">' + c.variacoes.length + ' exemplos</span>' +
        (props.length ? '<span class="selo">' + props.length + ' propriedades confirmadas</span>' : '<span class="selo selo-aviso">nenhuma propriedade visível no HTML</span>') +
        (slug === 'patterns-section-details-deprecated' ? '<span class="selo selo-aviso">descontinuado</span>' : '') +
        '</div>';

      h += '<h2 id="exemplo">Como fica</h2>' + exemplo(c.variacoes[0], true);

      h += '<h2 id="uso">Uso</h2><p>' + esc(gu.uso || '') + '</p>' +
        '<div class="aviso"><span>✎</span><div><b>Proposta de uso.</b> O catálogo oficial não traz regras escritas. O que vem abaixo foi deduzido dos exemplos e das práticas do gov.br. Confirme com a equipe antes de tratar como norma.</div></div>' +
        '<div class="duas">' +
        '<div class="lista-boa"><h3>Quando usar</h3><ul>' + (gu.quandoUsar || []).map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') + '</ul></div>' +
        '<div class="lista-ruim"><h3>Evite quando</h3><ul>' + (gu.eviteQuando || []).map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') + '</ul></div>' +
        '</div>';
      if (gu.notas) h += '<div class="aviso"><span>⚠︎</span><div>' + esc(gu.notas) + '</div></div>';

      h += '<h2 id="propriedades">Propriedades</h2>';
      if (props.length) {
        h += '<p>Atributos que aparecem no HTML gerado pelo catálogo, com os valores observados.</p>' +
          '<table class="tab"><thead><tr><th>Propriedade</th><th>Valores vistos</th><th>Exemplos em que aparece</th></tr></thead><tbody>' +
          props.map(function (p) {
            var d = c.propriedades[p];
            return '<tr><td><code>' + esc(p) + '</code></td><td>' + (d.valores.length ? d.valores.map(function (x) { return '<code>' + esc(x) + '</code>'; }).join(' ') : '<i>sem valor fixo</i>') + '</td><td>' + d.ocorrencias + '</td></tr>';
          }).join('') + '</tbody></table>';
      } else {
        h += '<div class="aviso"><span>⚠︎</span><div><b>Não deu para confirmar.</b> Este componente recebe tudo por ligação do Angular, e isso não aparece no HTML gerado. O que o componente aceita está visível pelo comportamento dos exemplos abaixo, não por uma lista de propriedades.</div></div>';
      }
      if (an.estadosObservados && an.estadosObservados.length) {
        h += '<h3>Estados vistos nos exemplos</h3><div class="selos">' +
          an.estadosObservados.map(function (e) { return '<span class="selo">' + esc(e) + '</span>'; }).join('') + '</div>';
      }
      if (an.ariaUsados && an.ariaUsados.length) {
        h += '<h3>Acessibilidade presente no HTML</h3><div class="selos">' +
          an.ariaUsados.map(function (e) { return '<span class="selo">' + esc(e) + '</span>'; }).join('') + '</div>';
      }

      h += '<h2 id="exemplos">Exemplos</h2>' +
        '<p>Os principais. Os ' + c.variacoes.length + ' do catálogo estão em <a href="#/catalogo/' + slug + '">catálogo completo</a>.</p>' +
        destaque.map(function (x) { return exemplo(x); }).join('');

      return h + passo(v[0], v[1]);
    });
  }

  function pgCatalogo() {
    var total = D.indice.componentes.reduce(function (a, c) { return a + c.variacoes; }, 0);
    var h = '<p class="trilha">Anexo</p><h1>Catálogo completo</h1>' +
      '<p class="lead">Os ' + total + ' exemplos do Storybook oficial, sem corte. Escolha um componente para ver todas as variações renderizando, com o código ao lado.</p>' +
      '<input class="busca" id="busca" type="search" placeholder="Buscar componente…" aria-label="Buscar componente">' +
      '<div class="filtros" id="filtros"><button type="button" data-cat="" aria-pressed="true">Todos</button>' +
      cats().map(function (g) { return '<button type="button" data-cat="' + esc(g.chave) + '" aria-pressed="false">' + esc(g.nome) + '</button>'; }).join('') +
      '</div><div class="grade" id="lista"></div><div class="vazio" id="vazio" hidden>Nada encontrado com esse nome.</div>';
    return h;
  }

  function ligaCatalogo() {
    var busca = el('#busca'), lista = el('#lista'), vazio = el('#vazio'), filtros = el('#filtros');
    var cat = '';
    function desenha() {
      var q = (busca.value || '').toLowerCase().trim();
      var itens = D.indice.componentes.filter(function (c) {
        if (cat && c.categoria !== cat) return false;
        if (!q) return true;
        return (c.nome + ' ' + c.categoria + ' ' + (c.tag || '') + ' ' + c.nomesVariacoes.join(' ')).toLowerCase().indexOf(q) >= 0;
      });
      lista.innerHTML = itens.map(function (c) {
        var gu = D.guia[c.slug] || {};
        return '<a class="cartao" href="#/catalogo/' + c.slug + '"><h3>' + esc(c.nome) + '</h3>' +
          '<p>' + esc(gu.resumo || '') + '</p><span class="selo">' + c.variacoes + ' exemplos</span></a>';
      }).join('');
      vazio.hidden = itens.length > 0;
    }
    busca.addEventListener('input', desenha);
    filtros.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      cat = b.getAttribute('data-cat');
      filtros.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      desenha();
    });
    desenha();
  }

  function pgCatalogoComp(slug) {
    return comp(slug).then(function (c) {
      return '<p class="trilha">Catálogo · ' + esc(NOMECAT[c.categoria] || c.categoria) + '</p><h1>' + esc(c.nome) + '</h1>' +
        '<p class="lead">Todas as ' + c.variacoes.length + ' variações do catálogo oficial, como saíram do Storybook.</p>' +
        '<div class="selos"><a class="selo selo-tinta" href="#/docs/componentes/' + slug + '">Ver a documentação deste componente</a>' +
        '<span class="selo">&lt;' + esc(c.tag) + '&gt;</span></div>' +
        c.variacoes.map(function (v) { return exemplo(v); }).join('') +
        passo(['#/catalogo', 'Catálogo completo'], ['#/docs/componentes/' + slug, 'Documentação de ' + c.nome]);
    });
  }

  function pgFaltando() {
    return fetch('faltando.json').then(function (r) { return r.json(); }).then(function (f) {
      var h = '<p class="trilha">Anexo</p><h1>O que falta</h1>' +
        '<p class="lead">' + esc(f.resumo) + '</p>';
      f.secoes.forEach(function (s) {
        h += '<h2 id="' + slugId(s.titulo) + '">' + esc(s.titulo) + '</h2><p>' + esc(s.texto) + '</p>';
        if (s.tabela) {
          h += '<table class="tab"><thead><tr>' + s.tabela.cabecalho.map(function (x) { return '<th>' + esc(x) + '</th>'; }).join('') + '</tr></thead><tbody>' +
            s.tabela.linhas.map(function (l) { return '<tr>' + l.map(function (x) { return '<td>' + x + '</td>'; }).join('') + '</tr>'; }).join('') +
            '</tbody></table>';
        }
        if (s.lista) h += '<ul>' + s.lista.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>';
      });
      return h + passo(['#/catalogo', 'Catálogo completo'], null);
    });
  }

  // ---------- roteador ----------
  function rota() {
    var r = location.hash.replace(/^#/, '') || '/';
    return r;
  }

  function desenhar() {
    var r = rota();
    document.body.classList.toggle('capa', r === '/');
    lateral.classList.remove('aberta');
    el('#bt-menu').setAttribute('aria-expanded', 'false');
    marcaTopo(r);
    if (r !== '/') montaLateral(r);
    principal.innerHTML = '<p class="carregando">Carregando…</p>';

    var p;
    if (r === '/') p = Promise.resolve(pgCapa());
    else if (r === '/docs') p = Promise.resolve(pgVisao());
    else if (r === '/docs/instalacao') p = Promise.resolve(pgInstalacao());
    else if (r === '/docs/ia') p = Promise.resolve(pgIA());
    else if (r === '/docs/fundamentos') p = Promise.resolve(pgFundamentos());
    else if (r === '/docs/diretrizes') p = Promise.resolve(pgDiretrizes());
    else if (r === '/docs/componentes') p = Promise.resolve(pgComponentes());
    else if (r === '/docs/faltando') p = pgFaltando();
    else if (r === '/catalogo') p = Promise.resolve(pgCatalogo());
    else if (r.indexOf('/docs/componentes/') === 0) p = pgComponente(r.split('/').pop());
    else if (r.indexOf('/catalogo/') === 0) p = pgCatalogoComp(r.split('/').pop());
    else p = Promise.resolve('<h1>Página não encontrada</h1><p class="lead">Esse endereço não existe por aqui.</p><p><a class="bt bt-primario" href="#/docs">Ir para a documentação</a></p>');

    p.then(function (html) {
      principal.innerHTML = html;
      ativaPalcos(principal);
      if (r === '/catalogo') ligaCatalogo();
      document.title = (principal.querySelector('h1') ? principal.querySelector('h1').textContent + ' · ' : '') + 'DS PGT';
      window.scrollTo(0, 0);
      if (r !== '/') principal.focus({ preventScroll: true });
    }).catch(function (err) {
      principal.innerHTML = '<h1>Não deu para carregar</h1><p class="lead">Algo falhou ao buscar os dados desta página.</p><pre style="background:var(--superficie-2);color:var(--texto);padding:12px;border-radius:8px">' + esc(err && err.message) + '</pre>';
    });
  }

  window.addEventListener('hashchange', desenhar);

  Promise.all([
    pega('dados/indice.json'), pega('dados/guia.json'),
    pega('dados/tokens.json'), pega('dados/analise.json')
  ]).then(function (r) {
    D.indice = r[0]; D.guia = r[1]; D.tokens = r[2]; D.analise = r[3];
    desenhar();
  }).catch(function (e) {
    principal.innerHTML = '<h1>Não deu para carregar</h1><p class="lead">Os dados da documentação não vieram. Se você abriu o arquivo direto do disco, suba um servidor local: <code>python3 -m http.server</code>.</p>';
  });
})();
