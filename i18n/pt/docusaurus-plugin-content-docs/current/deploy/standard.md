---
sidebar_label: Implantação padrão
title: Implantação padrão do AI Short | Build local, Vercel, Cloudflare e Docker
description: Tutorial de implantação padrão do AI Short que reutiliza o backend compartilhado oficial, com build local, implantação em Vercel em um clique, Cloudflare Pages e Docker, pronto para usar.
---

# Implantação padrão

Reutiliza o backend compartilhado oficial e funciona imediatamente. Primeiro faça fork do projeto e depois escolha uma forma de implantação.

**Requisitos de ambiente**: [Node.js 20.19.x / 22.12.0](https://nodejs.org/) ou superior; compatível com macOS, Windows (incluindo WSL) e Linux. Durante o build também é necessário acesso à internet (para buscar o snapshot dos prompts da comunidade; se não for possível, usa-se o snapshot local e o build conclui do mesmo jeito).

![Topologia da implantação padrão: após fazer fork do projeto, implante via build local, Vercel, Cloudflare Pages ou Docker e reutilize o backend compartilhado oficial pronto para uso (login, favoritos, comunidade, comentários e sincronização entre dispositivos)](/img/docs/standard-deploy-topology.svg)

## Build local

```shell
# instalar dependências
yarn

# desenvolvimento local
yarn start

# build: compila os 18 idiomas em blocos (uma única passada fica sem memória); a saída fica em build/; para um só idioma, veja --locale abaixo
yarn build
```

> **Compilar apenas alguns idiomas**: use `yarn build --locale <locale>` (por exemplo `zh-Hans`, `en`, `ja`…; a lista completa de locales está em `scripts/i18nLocales.mjs`).
>
> ⚠ Se você indicar **um único locale não padrão**, esse idioma vira a raiz do site (a saída vai direto para `build/` e as URLs ficam sem o prefixo `/en/`). Para gerar vários idiomas de uma vez, liste todos os locales em **um único** comando, começando pelo padrão: `yarn build --locale zh-Hans --locale en` (→ `build/` como raiz em chinês e `build/en/`). Para os 18 idiomas, use simplesmente `yarn build` (blocos automáticos + sitemap mesclado).

Ao terminar o build, `build/` é o artefato que pode ser implantado em qualquer servidor estático; localmente, você pode pré-visualizar com `yarn serve`.

> Os hooks anteriores ao build executam automaticamente `scripts/generate.mjs`: geram os estilos estáticos do antd, mais de 5000 páginas de detalhe de prompts, o snapshot da comunidade etc. É normal que o primeiro build demore mais.

## Implantação no Vercel

Clique no botão abaixo para implantar no Vercel em um clique:

[![Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Frockbenben%2FChatGPT-Shortcut%2Ftree%2Fmain)

> **Atenção**: o plano gratuito do Vercel pode falhar por falta de memória. Nesse caso, implante apenas um idioma: entre no projeto em **Settings → Build & Deployment → Build Command**, clique em **Override** e use um comando de idioma único (`yarn build --locale zh-Hans` para chinês, `yarn build --locale pt` para português etc.).
>
> Se quiser conseguir acompanhar as atualizações do projeto original com um clique depois, use Fork em vez de criar um repositório novo; veja [Ativar a sincronização de atualizações](./sync-updates).

## Implantação no Cloudflare Pages

Primeiro 👉 [faça fork deste projeto](https://github.com/rockbenben/ChatGPT-Shortcut/fork) e depois siga estes passos:

1. Abra a [página de criação do Pages](https://dash.cloudflare.com/?to=/:account/workers-and-pages/create/pages) e escolha **Connect to Git**. Se parar na página Create a Worker, a entrada do Pages é o link **Get started** no rodapé
2. Conecte o repositório que você acabou de forkear
3. Configure o build:
   - **Build command**: `yarn build --locale zh-Hans` (troque o locale conforme o idioma a implantar; para português use `yarn build --locale pt`)
   - **Output directory**: `build`
   - **Environment variables**: `YARN_VERSION` = `1.22.22`
4. Clique em **Deploy** e aguarde o Cloudflare Pages concluir o build

> **O `YARN_VERSION` não é opcional**: o sistema de build v3 da Cloudflare usa Yarn 4.9.1 por padrão e não infere mais a versão a partir do `yarn.lock` como na v2. Este repositório tem um lockfile do Yarn Classic v1; sem fixar a versão, o Yarn 4 assume o controle. Não é preciso configurar o Node: a v3 usa 22.16.0 por padrão, que já atende ao mínimo de 22.12 exigido pelo projeto.

A partir daí, cada novo push de código dispara automaticamente o build e a implantação.

## Implantação com Docker

Implantação com um único comando:

```bash
# ghcr.io
docker run -d -p 3000:3000 --name chatgpt-shortcut ghcr.io/rockbenben/chatgpt-shortcut:latest

# docker hub
docker run -d -p 3000:3000 --name chatgpt-shortcut rockben/chatgpt-shortcut:latest
```

Ou com `docker-compose`:

```yml
services:
  chatgpt-shortcut:
    container_name: chatgpt-shortcut
    image: ghcr.io/rockbenben/chatgpt-shortcut:latest
    ports:
      - "3000:3000"
    restart: unless-stopped
```

A imagem é compilada e publicada nas releases do GitHub, com suporte a amd64 e arm64; a tag `latest` acompanha as versões estáveis. Você também pode compilar na raiz deste repositório:

```bash
docker build -t chatgpt-shortcut .
docker run -d -p 3000:3000 --name chatgpt-shortcut chatgpt-shortcut
```

## Documentação relacionada

- [Configuração e personalização](./configuration) - Alterar título, prompts e backend do site
- [Versão de implantação offline](./offline) - Solução offline para ambientes sem internet
- [Ativar a sincronização de atualizações](./sync-updates) - Fazer seu fork acompanhar o projeto original
