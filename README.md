# Vuump

Site de desenvolvimento e marketing digital de Carlos Lima e Catarina Ferreira. A marca é Vuump e o domínio mantém-se em [webfusionlab.pt](https://webfusionlab.pt). A aplicação usa Next.js 16, Tailwind CSS 4 e next-intl em português, espanhol e inglês.

## Desenvolvimento local

Usar Node.js 24 e npm. Se ainda não existir, criar `.env.local` a partir de [`.env.example`](.env.example). Manter as credenciais fora do Git.

```bash
npm ci
npm run dev
```

Abrir [localhost:3001/pt](http://localhost:3001/pt). As outras versões começam em `/es` e `/en`. Os textos estão em [messages](messages) e [src/content](src/content).

## Pedidos de proposta

O formulário envia os pedidos através de `POST /api/contact` e do Resend para uma caixa de email partilhada. O Carlos e a Catarina gerem aí os contactos, as propostas e as vendas conforme o guia comercial interno. O site não mantém uma base de dados de pedidos nem uma área privada.

O email pode incluir a página de origem e os parâmetros `utm_source`, `utm_medium` e `utm_campaign`. O site não instala cookies de rastreio, píxeis de publicidade ou scripts de análise.

## Configuração

Em produção, usar os segredos do GitHub Actions acessíveis ao ambiente `production`, exceto para a variável pública do Search Console.

| Nome | Configuração |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://webfusionlab.pt` |
| `RESEND_API_KEY` | Chave do Resend com permissão de envio |
| `CONTACT_FROM` | Remetente de um domínio verificado no Resend |
| `CONTACT_TO` | Endereço da caixa partilhada |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Opcional. Número internacional com indicativo, só com algarismos. Deixar vazio para ocultar a ligação |
| `GOOGLE_SITE_VERIFICATION` | Variável opcional do GitHub Actions com o valor de `content` da etiqueta de verificação do Google Search Console |

As alterações às variáveis públicas e à verificação do Google exigem uma nova compilação.

## Verificação local

```bash
npm run lint
npm run typecheck
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

O Playwright inicia automaticamente o servidor em `http://localhost:3164` com a compilação local. Os testes automáticos não confirmam a entrega real de email.

## Antes de publicar

- Confirmar o acesso das duas pessoas à caixa partilhada e testar a receção e a resposta a um pedido de teste autorizado.
- Rever os dados de contacto, as condições dos pacotes, o responsável pelo tratamento de dados e a política de conservação da correspondência.
- Confirmar o domínio atual, os três idiomas, a configuração da produção e os testes acima.

## Publicação

Um envio para `main` aciona o [GitHub Actions](.github/workflows/build.yml). Após as verificações, a integração contínua compila a imagem Docker e publica-a em `ghcr.io/carloslimamecwide/newfusion` com o SHA curto e `latest`. A publicação no registo usa `GITHUB_TOKEN`.

O executor alojado na VPS atualiza o `.env` e o [ficheiro do Docker Compose](docker-compose.production.yml) em `/srv/apps/webfusionlab`, descarrega a imagem pelo SHA e inicia o serviço `web`. A VPS precisa de acesso de leitura ao registo e das redes externas `apps` e `data`. A imagem de produção é sempre compilada na integração contínua.

Após publicar, verificar [robots.txt](https://webfusionlab.pt/robots.txt) e [sitemap.xml](https://webfusionlab.pt/sitemap.xml). Se o Search Console estiver configurado, confirmar a propriedade e submeter o sitemap. Consultar o [guia de reversão](docs/rollback.md) para repor uma versão anterior.
