---
name: Vuump
description: Identidade monocromática para desenvolvimento e marketing digital
colors:
  paper: "oklch(0.985 0.004 85)"
  surface: "oklch(0.962 0.004 85)"
  surface-2: "oklch(0.946 0.004 85)"
  ink: "oklch(0.145 0.006 255)"
  ink-soft: "oklch(0.245 0.006 255)"
  graphite: "oklch(0.48 0.006 255)"
  line: "oklch(0.865 0.005 255)"
  line-dark: "oklch(0.28 0.006 255)"
  success: "oklch(0.48 0.12 155)"
  danger: "oklch(0.49 0.16 25)"
typography:
  family: "Manrope, system-ui, sans-serif"
  displaySize: "clamp(2.25rem, 14cqi, 6.25rem)"
  displayWeight: 490
  displayLineHeight: 1.025
  headlineSize: "var(--size-section)"
  bodySize: "var(--size-copy)"
rounded:
  control: "999px"
  media: "4px"
spacing:
  gutter: "clamp(1.25rem, 5vw, 4.5rem)"
  section: "var(--section-y)"
---

# Sistema visual da Vuump

A composição usa fundo de papel, tinta escura, títulos de grande escala e linhas finas. A escultura tridimensional na abertura e a demonstração de campanha são os principais elementos visuais. A tipografia distingue a oferta, os nomes da equipa e as ações.

## Fundamentos

- Usar as variáveis de [globals.css](src/app/globals.css) e os módulos CSS de cada página. A classe `.wrap` limita a largura útil a 1380 px com margens fluidas.
- Alternar o fundo `--paper` com bandas `--ink` para serviços, processo e chamadas à ação. Reservar `--graphite` para texto de apoio e `--line` para separadores de 1 px.
- Manter cantos retos ou com raio máximo de 4 px nas imagens. Usar formas arredondadas nas ações principais e nos controlos circulares.
- Reservar as cores de sucesso e erro para estados funcionais, sempre acompanhados por texto. Evitar sombras em blocos de texto, gradientes nas letras e grelhas de cartões decorativos.
- Usar imagens locais de [public/images](public/images). Explicar o conteúdo relevante no texto alternativo e usar `alt=""` nas imagens puramente decorativas. Uma imagem conceptual não representa um cliente nem um resultado real.

## Tipografia

A fonte variável Manrope é servida localmente com `next/font/local`. O logótipo tipográfico é `vuump.`, numa linha, com peso 800. Em texto corrido, escrever «Vuump».

- A escala fluida está em [globals.css](src/app/globals.css). Escolher o estilo pela função do texto. Os módulos de página definem a grelha e o espaço disponível.
- O título de abertura ocupa três linhas e adapta-se à largura da coluna. O traço baixo final é decorativo e fica oculto dos leitores de ecrã.
- Usar `--type-page` nos títulos das páginas e `--type-feature` para os nomes de serviço junto de uma imagem. As secções usam `--type-section`, os perfis e pacotes usam `--type-title` e as funções, serviços e etapas usam `--type-item`.
- As introduções usam `--type-lead` com entrelinha de 1,43. Os parágrafos usam `--type-copy` com entrelinha de 1,55. Reservar `--type-action` para botões e ligações de ação, `--type-ui` para navegação e etiquetas e `--type-note` para notas.
- Reservar as maiúsculas espaçadas para indicações curtas como «Demonstração». Evitar cortar acentos, descendentes ou nomes próprios.

## Navegação e ações

O cabeçalho acompanha a deslocação da página. Em ecrãs largos, colocar a marca à esquerda, a navegação ao centro e o seletor PT/ES/EN com «Pedir proposta» à direita. O rodapé repete o seletor e inclui a ligação à privacidade. Ao mudar de idioma, preservar a página e o serviço selecionado.

- Usar `.button-primary` em fundo claro e `.button-inverse` nas bandas escuras. A seta da ação principal fica dentro de um círculo. Abaixo de 344 px, a abertura omite a seta para dar espaço às duas ações. A altura mínima é 48 px.
- Identificar as ligações secundárias com sublinhado. Os estados de foco têm contorno visível. O movimento das setas ao passar o ponteiro é opcional.
- Abaixo de 1024 px, usar o menu nativo `details` com `summary` de 48 px. Permitir fechar com Escape e devolver o foco ao controlo.

## Página inicial

1. Abrir com duas colunas, 52% para título, descrição e ações «Pedir proposta» e «Ver pacotes», 48% para a escultura com contorno circular.
2. Apresentar uma banda escura com acesso ao catálogo e duas listas de ligações, uma por área.
3. Identificar a campanha fictícia de arquitetura como demonstração. O diálogo simula o anúncio, a página e o pedido de visita. A simulação não envia dados. A ação final encaminha para um pedido de proposta real.
4. Apresentar o Carlos e a Catarina pelo nome e função, com uma descrição breve e sem retratos fictícios.
5. Numerar as quatro etapas do processo numa segunda banda escura. Fechar a página com uma pergunta e «Pedir proposta».

## Serviços, pacotes e contacto

As páginas de serviço apresentam o âmbito, as etapas, as perguntas frequentes e a ação para pedir proposta. Mostrar os quatro pacotes em linhas numeradas. Toda a linha é uma ligação para o formulário com a opção correspondente selecionada. Manter os preços de referência fora do site.

O formulário apresenta nome, email, serviço e mensagem, com etiquetas visíveis e ligação à privacidade. Associar os erros a cada campo com `aria-describedby`, anunciar o resultado com `aria-live` e evitar envios repetidos. As perguntas frequentes usam `details` e `summary`. Mostrar WhatsApp só quando existir um número válido.

## Escultura e movimento

- A [escultura](src/components/HeroSculpture.tsx) combina 68 linhas tubulares, ligações e nós. Preservar o material mate, a sombra suave e o espaço entre a forma e o texto.
- Começar pela imagem WebP local. Carregar Three.js de forma assíncrona apenas quando houver suporte para WebGL 2 e o dispositivo permitir movimento. Manter a imagem estática abaixo de 768 px, com `saveData`, com movimento reduzido ou em caso de falha gráfica.
- Limitar a densidade de píxeis a 1,5. Ajustar o enquadramento ao tamanho do contentor e suspender a animação quando a página estiver oculta ou a escultura se afastar da área visível.
- Usar transições breves de 160 a 220 ms nos controlos. Respeitar `prefers-reduced-motion`. A compreensão do conteúdo e a utilização do formulário devem ser independentes de movimento, WebGL e JavaScript.

## Revisão em diferentes ecrãs

- **390 px** — Confirmar a ordem do título, das ações e da imagem estática. As listas, a equipa e o processo passam a uma coluna.
- **768 px** — Confirmar a leitura da abertura em duas colunas, a navegação compacta e a ausência de sobreposição entre o título e a escultura.
- **1440 px** — Verificar o alinhamento das margens, o equilíbrio entre texto e escultura e a leitura das duas áreas de serviço.
- **Teclado e ampliação** — Rever os três idiomas. Testar a ligação para o conteúdo, a ordem de foco, a abertura e o fecho do diálogo, os erros e o reenvio do formulário. A 200% de ampliação, permitir a quebra dos textos e evitar deslocação horizontal.
