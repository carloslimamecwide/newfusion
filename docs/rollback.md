# Repor uma versão anterior da Vuump

A aplicação mantém o domínio `webfusionlab.pt`, a pasta `/srv/apps/webfusionlab` e a imagem `ghcr.io/carloslimamecwide/newfusion`. A reversão troca apenas a imagem. As definições atuais de `.env` e do Docker Compose permanecem em vigor.

## Identificar a versão

No [histórico do GitHub Actions](https://github.com/carloslimamecwide/newfusion/actions/workflows/build.yml), escolher uma publicação anterior que tenha funcionado. Em Packages, confirmar que a imagem `newfusion` existe no GHCR com a etiqueta do SHA curto desse commit. Confirmar também que aceita a configuração atual.

Na VPS, registar a imagem em execução antes de a substituir.

```bash
cd /srv/apps/webfusionlab
docker inspect --format '{{.Config.Image}}' webfusionlab-web
```

Se o registo exigir autenticação e a sessão da VPS tiver expirado, usar uma conta com acesso de leitura ao pacote. O token com permissão `read:packages` passa pela entrada padrão.

```bash
printf '%s' "$GHCR_PAT" | docker login ghcr.io -u "$GITHUB_USER" --password-stdin
```

## Repor a imagem

Substituir `abc1234` pela etiqueta confirmada. Manter a mesma sessão para que ambos os comandos usem a mesma versão. Sem `TAG`, o Compose seleciona `latest`.

```bash
export TAG=abc1234
docker compose pull web && docker compose up -d --no-deps web
```

## Verificar

```bash
docker compose ps web
docker inspect --format '{{.Config.Image}} {{.State.Health.Status}}' webfusionlab-web
docker compose logs --tail 50 web
curl -fsSL -o /dev/null https://webfusionlab.pt/pt
curl -fsSL -o /dev/null https://webfusionlab.pt/pt/contacto
unset TAG
```

Confirmar a etiqueta, o estado `healthy` e a abertura da página inicial e do formulário. A próxima publicação a partir de `main` voltará a selecionar a imagem criada pela integração contínua.
