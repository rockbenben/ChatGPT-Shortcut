---
sidebar_label: Explicação da interface
title: Guia da interface do AI Short | Filtros por tags e busca inteligente
description: "Domine a interface do AI Short: entenda o layout da página inicial, os filtros por tags, a busca por palavras-chave, os detalhes dos cartões e o preenchimento de variáveis para encontrar o prompt que você precisa."
---

# Explicação da interface

A página inicial mostra o cabeçalho, a **caixa de pesquisa**, os **filtros de categoria** e os **cartões de prompts**, nessa ordem.

![](/img/docs/interface-home.png)

## Cabeçalho

As ações no cabeçalho dependem de você estar conectado ou não.

- **Sem login**: «Prompts da comunidade» + «Entrar»
- **Com login**: troca de visualização («Explorar» ⇄ «Minha coleção»), «Criar prompt» e o menu de ajustes («Minha Conta» e «Sair»)

> 💡 Você pode navegar, pesquisar e copiar prompts selecionados e compartilhar links sem entrar. Entre para salvar favoritos, criar prompts ou sincronizar sua coleção.

No celular, após entrar, você pode alternar a visualização, criar um prompt (+) e abrir as configurações na mesma linha. Ao pesquisar, o teclado fecha e o texto permanece.

Para compartilhar um prompt, clique no título do cartão e selecione **Compartilhar link** na página de detalhes.

## Busca por palavras-chave

Pesquisa no título, na descrição, no conteúdo e nas observações dos prompts.

- No desktop, pressione **`Ctrl + K`** (**`⌘ + K`** no macOS) para focar o campo de busca e `Esc` para sair
- Na página inicial, a busca cobre os **prompts selecionados**; com login, também pesquisa seus **favoritos** e **prompts personalizados**
- Com tags selecionadas, a busca fica limitada a essas tags
- Os resultados de busca e filtragem são ordenados por **popularidade de cópia**
- Se não houver resultados na página inicial, a busca é refeita automaticamente nos [prompts da comunidade](./community); os resultados da comunidade indicam a origem

A barra de pesquisa permanece no mesmo lugar ao alternar entre as visualizações. Ao pesquisar, a lista de categorias se recolhe e mantém sua seleção. Toque no × do campo para apagar apenas o texto.

A busca ignora os espaços no início e no fim do texto e mantém os espaços entre as palavras. Enviar apenas espaços limpa o campo de busca.

![](/img/docs/interface-search.png)

> Se aparecer **Falha ao carregar**, selecione **Tentar novamente** para repetir a busca.

No celular, os resultados aparecem abaixo dos filtros. A página não rola automaticamente. Se precisar, role para baixo.

![Botão para tentar novamente após uma falha na pesquisa da comunidade](/img/docs/search-retry/search-retry-pt.png)

## Filtros por categoria

Filtre por área e função do prompt. Por padrão são exibidas as 8 categorias mais usadas e o restante fica em «**Mais (17)**»; ao expandir, você vê as 25 tags completas.

- Clique em «**Tudo**» para remover o filtro de tags
- Com uma tag selecionada, aparece à esquerda «**Limpar filtros (n)**», que apaga de uma vez tags e palavras-chave
- Ao selecionar **2 tags ou mais**, surge no canto superior direito o alternador **Qualquer uma / Todas**:
  - **Qualquer uma** (padrão): exibe os prompts que correspondem a qualquer uma das tags
  - **Todas**: exibe apenas os que correspondem a todas elas

No celular, deslize para ver as categorias ou toque na seta para expandir ou recolher a lista.

![](/img/docs/interface-filter.png)

![No celular, deslize para ver as categorias ou toque na seta para expandir ou recolher a lista.](/img/docs/interface-mobile.png)

## Cartões de prompts

Os prompts selecionados seguem a ordem de recomendação editorial; depois de buscar ou filtrar, são ordenados por popularidade de cópia.

### Informações do cartão

Cada cartão mostra título, descrição, tags e link de origem. O ícone de chama e o número no canto superior direito indicam a popularidade acumulada de cópias; os prompts da comunidade também exibem o autor e os votos positivos e negativos.

### Ver detalhes

- Clique no corpo do cartão para abrir a **prévia**, preencher variáveis ou copiar o texto. Com o foco no título, pressione `Tab` e depois `Enter`.
- Clique no título para abrir a **página de detalhes**: além do conteúdo, inclui recomendações relacionadas, perguntas frequentes, botão de compartilhar e área de discussão

![](/img/docs/prompt-card.webp)

### Copiar prompt

Clique em «**Copiar**» na parte inferior do cartão ou na página de detalhes. Nos prompts com `[marcadores]`, você pode completá-los antes com «Preencher variáveis» e depois copiar o resultado com «Copiar resultado».

### Favoritar prompt

Com login, aparece um botão de coração no cartão; clique para adicionar o prompt à [Minha coleção](./my-collection).

## Carregamento da lista

A lista de prompts selecionados **carrega mais automaticamente ao chegar ao final**, sem paginação manual. Se o carregamento falhar, aparecem na parte inferior «Falha ao carregar» e um botão «Tentar novamente».

## Visualização Minha coleção

Em [Minha coleção](./my-collection), use a barra de pesquisa no topo e filtre por tipo ou tag personalizada.

## Documentação relacionada

- [Primeiros passos](./getting-started) - Uso básico
- [Minha coleção](./my-collection) - Favoritos, tags e ordenação
- [Prompts da comunidade](./community) - Descobrir e compartilhar
