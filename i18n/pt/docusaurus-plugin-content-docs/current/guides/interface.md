---
sidebar_label: Explicação da interface
title: Guia da interface do AI Short | Filtros por tags e busca inteligente
description: "Domine a interface do AI Short: entenda o layout da página inicial, os filtros por tags, a busca por palavras-chave, os detalhes dos cartões e o preenchimento de variáveis para encontrar o prompt que você precisa."
---

# Explicação da interface

A página inicial do AI Short é dividida de cima para baixo em quatro blocos: **área da marca**, **barra de filtros por categoria**, **campo de busca** e **lista de cartões de prompts**. Após o login aparecem também a troca de visualização, a criação de prompts e o menu da conta. Esta seção mostra como usar tudo isso para encontrar rapidamente o que você procura.

![](/img/docs/interface-home.png)

## Área da marca

No topo ficam o nome da marca, um slogan e os modelos compatíveis (ChatGPT, DeepSeek, Claude, Gemini, etc.); logo abaixo, os botões de acesso:

- **Sem login**: «Prompts da comunidade» + «Entrar»
- **Com login**: troca de visualização («Explorar» ⇄ «Minha coleção»), «Criar prompt» e, à direita, o menu de ajustes («Minha Conta» e «Sair»)

> 💡 No AiShort você pode explorar, pesquisar e copiar todos os prompts selecionados sem fazer login. A conta serve apenas para favoritar, criar, sincronizar e compartilhar.

## Filtros por categoria

Filtre por área e função do prompt. Por padrão são exibidas as 8 categorias mais usadas e o restante fica em «**Mais (17)**»; ao expandir, você vê as 25 tags completas.

- Clique em «**Tudo**» para remover o filtro de tags
- Com uma tag selecionada, aparece à esquerda «**Limpar filtros (n)**», que apaga de uma vez tags e palavras-chave
- Ao selecionar **2 tags ou mais**, surge no canto superior direito o alternador **OR / AND**:
  - **OR** (padrão): exibe os prompts que correspondem a qualquer uma das tags
  - **AND**: exibe apenas os que correspondem a todas elas

No celular, a linha de tags rola na horizontal e, ao expandir «Mais», as tags quebram em várias linhas.

![](/img/docs/interface-filter.png)

## Busca por palavras-chave

Pesquisa no título, na descrição, no conteúdo e nas observações dos prompts.

- No desktop, pressione **`Ctrl + K`** (**`⌘ + K`** no macOS) para focar o campo de busca e `Esc` para sair
- Na página inicial, a busca cobre os **prompts selecionados**; com login, também pesquisa seus **favoritos** e **prompts personalizados**
- Com tags selecionadas, a busca fica limitada a essas tags
- Os resultados de busca e filtragem são ordenados por **popularidade de cópia**
- Se não houver resultados na página inicial, a busca é refeita automaticamente nos [prompts da comunidade](./community); os resultados da comunidade indicam a origem

![](/img/docs/interface-search.png)

> Falha na busca (rede ou serviço) e «nenhum resultado» são estados diferentes: em caso de falha aparecem «Falha ao carregar dados» e um botão «Tentar novamente», sem fingir que a busca voltou vazia.

## Cartões de prompts

Os prompts selecionados seguem a ordem de recomendação editorial; depois de buscar ou filtrar, são ordenados por popularidade de cópia.

### Informações do cartão

Cada cartão mostra título, descrição, tags e link de origem. O ícone de chama e o número no canto superior direito indicam a popularidade acumulada de cópias; os prompts da comunidade também exibem o autor e os votos positivos e negativos.

### Ver detalhes

- Clique em qualquer parte do cartão para abrir a **janela de detalhes**: conteúdo completo, tradução e observações, com preenchimento de variáveis e cópia direta
- Clique no título para abrir a **página de detalhes**: além do conteúdo, inclui recomendações relacionadas, perguntas frequentes, botão de compartilhar e área de discussão

![](/img/docs/prompt-card.webp)

### Copiar prompt

Clique em «**Copiar**» na parte inferior do cartão ou na página de detalhes. Nos prompts com `[marcadores]`, você pode completá-los antes com «Preencher variáveis» e depois copiar o resultado com «Copiar preenchido».

### Favoritar prompt

Com login, aparece um botão de coração no cartão; clique para adicionar o prompt à [Minha coleção](./my-collection).

## Carregamento da lista

A lista de prompts selecionados **carrega mais automaticamente ao chegar ao final**, sem paginação manual. Se o carregamento falhar, aparecem na parte inferior «Falha ao carregar dados» e um botão «Tentar novamente».

O botão flutuante de compartilhar no canto inferior direito permite indicar o AiShort para amigos: compartilhamento do sistema, cópia do link e X, Telegram, LinkedIn, WhatsApp, Facebook e Reddit, além do Weibo.

## Visualização Minha coleção

Com login, alterne para «**Minha coleção**»: o layout é diferente da biblioteca de prompts e mostra no topo suas estatísticas e o selo de nível e, abaixo, os filtros por tipo, as tags personalizadas e o campo de busca. Os detalhes estão em [Minha coleção](./my-collection).

## Documentação relacionada

- [Primeiros passos](./getting-started) - Uso básico
- [Minha coleção](./my-collection) - Favoritos, tags e ordenação
- [Prompts da comunidade](./community) - Descobrir e compartilhar
