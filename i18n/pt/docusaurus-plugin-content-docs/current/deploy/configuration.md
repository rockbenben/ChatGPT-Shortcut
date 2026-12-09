---
sidebar_label: Configuração e personalização
title: Configuração e personalização do AI Short | Título, prompts e backend próprio
description: "Personalize o AI Short: altere o título e a descrição do site, adicione prompts à página inicial, conecte um backend próprio e conheça os artefatos de build e a estrutura dos módulos da API."
---

# Configuração e personalização

O AI Short é open source, então você pode alterar livremente o nome, a descrição, os prompts e o backend do site.

## Título e descrição do site

Edite `docusaurus.config.js`:

- `title` / `tagline`: título e subtítulo do site
- `url` / `baseUrl`: endereço de implantação
- `i18n`: idiomas e idioma padrão

O título SEO, a descrição e o slogan da página inicial ficam em `src/data/constants.tsx` (`TITLE`, `DESCRIPTION`, `SLOGAN`, `SITE_NAME` etc.).

## Documentação e introdução

Altere os arquivos correspondentes no diretório `docs/`; as traduções para outros idiomas ficam em `i18n/<locale>/docusaurus-plugin-content-docs/current/`. A estrutura da barra lateral está em `sidebars.js`.

## Prompts da página inicial

Os dados de origem ficam em `src/data/prompt.json`: um array em que cada objeto guarda as versões de todos os idiomas sob chaves de código como `zh` / `en` / `ja`. Ao adicionar um prompt, o formato é:

```json
{
  "zh": {
    "title": "custom prompt",
    "prompt": "custom prompt",
    "description": "custom description",
    "remark": "custom mark"
  },
  "en": {
    "title": "custom prompt",
    "prompt": "custom prompt",
    "description": "custom description",
    "remark": "custom mark"
  },
  "website": null,
  "tags": ["music"],
  "id": 500,
  "weight": 1
}
```

- Os valores de `tags` ficam em `src/data/tags.tsx`; para adicionar uma tag também é preciso acrescentar as traduções nos 18 idiomas (`i18n/<locale>/code.json`)
- `website` é o link de origem; se não houver, use `null`
- `weight` é o peso de ordenação; a ordem padrão da página inicial também depende de `ALL_IDS` em `src/data/constants.tsx`

Depois de editar, execute `python CodeUpdateHandler.py`; o script irá:

1. Dividir e gerar `src/data/prompt_<locale>.json` por idioma
2. Gerar `src/data/cards/<id>_<locale>.json` para cada prompt e idioma (com recomendações relacionadas, meta título/descrição, FAQ e data de publicação)
3. Gerar os conjuntos de cartões padrão de `src/data/default/`
4. Fazer a conversão de simplificado para tradicional com o OpenCC
5. Gerar o contêiner da página inicial de cada idioma `i18n/<locale>/docusaurus-plugin-content-pages/index.tsx` (o idioma padrão usa diretamente `src/pages/index.tsx`)

![Fluxo de dados: o dado mestre prompt.json passa pelo python CodeUpdateHandler.py, que o divide por idioma e gera os arquivos de prompts de cada idioma e os JSON de cartões por id, com conversão de simplificado para tradicional via OpenCC](/img/docs/data-pipeline.svg)

`src/data/meta_cards.json` é a fonte editorial do título e da descrição SEO de cada prompt, e `src/data/meta_faqs.json` é a fonte editorial das FAQ das páginas de detalhes; o `CodeUpdateHandler.py` incorpora ambos ao cartão correspondente conforme o idioma.

> **Atenção**: prefira colocar `id` a partir de 500 para evitar conflitos com os IDs de prompts existentes ou de conteúdo da comunidade. O `CodeUpdateHandler.py` gera os dados dos cartões e o `scripts/genPromptPages.mjs` gera os contêineres das páginas de detalhes; os dois rodam automaticamente nos hooks anteriores via `scripts/generate.mjs`, então não é preciso criar arquivos de página à mão. Os prompts personalizados não têm, por padrão, meta descrição selecionada nem dados de comentários.

## Artefatos gerados no build

Os arquivos a seguir são gerados por scripts e **não devem ser editados manualmente** (a maioria também está no `.gitignore`):

| Artefato | Script de geração |
| --- | --- |
| `src/css/antd.dark.css` (estilos antd para claro e escuro) | `scripts/genAntdCss.mjs` |
| `src/pages/prompt/<id>.tsx` e os contêineres de cada idioma | `scripts/genPromptPages.mjs` |
| `src/data/communitySnapshot.json` (snapshot inicial da comunidade) | `scripts/genCommunitySnapshot.mjs` |
| `src/data/community/` (corpus completo da comunidade, apenas na ramificação de implantação) | `scripts/genCommunityData.mjs` |
| `/community-data/*.json` (fragmentos da mesma origem) | `plugin-community-shards.js` (`postBuild`) |

O `scripts/generate.mjs` é o único ponto de orquestração: `prestart` / `predev` / `pretypecheck` / `prebuild` / `predeploy` são apenas `node scripts/generate.mjs [--prod]`. O script ignora os geradores que não existem na ramificação atual, então o mesmo código funciona nas ramificações `speed` / `main` / `offline`. Em desenvolvimento, o snapshot da comunidade é escrito por padrão como stub vazio (sem rede); apenas `--prod` busca os dados reais.

## Backend personalizado

O projeto se conecta por padrão a um backend compartilhado (dele dependem login, favoritos, comunidade, comentários e sincronização entre dispositivos); `src/api` oferece o contrato completo da interface como referência. O serviço de backend não é open source; se você precisa de uma **autoimplantação completa com backend**, consulte [Escolha um modelo de implantação](../deploy#escolha-um-modelo-de-implantação).

Estrutura dos módulos da API:

```
src/api/
├── index.ts        # ponto de exportação unificado
├── config.ts       # configuração da URL da API
├── client.ts       # cliente Axios (com interceptores de autenticação)
├── token.ts        # leitura e escrita do token (independente do axios para o pacote principal não importá-lo)
├── auth.ts         # API de autenticação (login/cadastro/OAuth/sem senha)
├── user.ts         # informações do usuário
├── prompts.ts      # CRUD de prompts + busca + votação
├── favorites.ts    # atualização incremental de favoritos
├── myspace.ts      # dados do meu espaço (fonte de dados principal)
├── comments.ts     # sistema de comentários
├── homepage.ts     # dados dos cartões da página inicial (tudo de JSON estático, sem backend)
└── sessionCache.ts # rastros locais a limpar no logout (compartilhados pelos três caminhos de saída)
```

Cache: os dados da API usam `lscache` junto com ETag para um armazenamento inteligente; quando o servidor responde 304 Not Modified, o cache local é reutilizado e o tráfego diminui. Os prompts da página inicial são empacotados como JSON estático por idioma e não passam pelo backend.

## Tema e estilos

- Os tokens do tema do Ant Design ficam em `src/theme/antdTokens.mjs` e são compartilhados por `src/theme/Root.tsx` (`ConfigProvider` em tempo de execução) e `scripts/genAntdCss.mjs` (extração estática no build)
- As variáveis CSS do site e os dois conjuntos de cores, claro e escuro, ficam em `src/css/custom.css`
- Depois de alterar tokens ou o uso de componentes, execute `node scripts/genAntdCss.mjs --force` para regenerar os estilos e então `yarn start` para pré-visualizar
