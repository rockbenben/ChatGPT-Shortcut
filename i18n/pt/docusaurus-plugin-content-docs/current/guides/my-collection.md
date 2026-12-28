---
sidebar_label: Minha coleção
title: Minha coleção do AI Short | Tags personalizadas e ordenação por arrastar
description: Favorites os prompts de IA de que mais gosta e organize tudo com tags personalizadas. Ordene arrastando, filtre e pesquise para montar sua própria biblioteca de prompts.
---

# Minha coleção

Com a conta conectada, a visualização **Minha coleção** permite organizar os prompts de que você gosta como se fossem favoritos do navegador: ordem por arrastar e soltar, tags personalizadas e filtro por tag para tê-los sempre à mão. Os prompts que você criar também aparecem aqui.

:::tip[Versão online e versão offline]

Na versão online os favoritos ficam no servidor (é preciso fazer login); na [versão de implantação offline](../deploy/offline) ficam no navegador (localStorage, sem login). As funcionalidades são praticamente as mesmas.

:::

## Alternância de visualização

O botão de troca de visualização no topo oferece dois modos:

- **Explorar**: navega pelos prompts públicos selecionados
- **Minha coleção**: mostra seus favoritos e seus prompts personalizados

O navegador lembra da sua escolha e volta à última visualização no próximo acesso. Você também pode forçá-la pelos links `/?view=explore` e `/?view=collection`.

![Visualização Minha coleção](/img/docs/my-collection-view.webp)

## Visão geral da coleção

No computador, as estatísticas e o emblema de nível aparecem no topo da coleção.

- Quatro estatísticas: **Total** / **Meus Prompts** / **Favoritos** / **Tags Personalizadas**
- Um **selo de nível** (L0–L9, exibido na página como L00–L09): sobe conforme o **número de prompts que você compartilhou publicamente**; clique no selo para abrir [Minha Conta](./account) e ver os detalhes do nível

## Adicionar favoritos

Clique no botão de coração «Favoritar» no cartão ou na página de detalhes para adicionar o prompt à Minha coleção.

Ao favoritar um prompt da comunidade, um voto positivo é registrado automaticamente, o que ajuda o bom conteúdo a ganhar mais visibilidade.

## Filtros e busca

A barra de ferramentas no topo da visualização de coleção ajuda a localizar conteúdo rapidamente:

- Três abas **Tudo / Prompts / Favoritos** para filtrar por tipo
- Clique em uma tag personalizada para filtrar por ela (só uma tag vale por vez; clique de novo para remover)
- O campo de busca localiza por palavra-chave (no desktop, **`Ctrl + K`** para focar e `Esc` para sair)

Se não houver filtros ativos nem resultados na sua coleção, a busca continua nos prompts selecionados e depois nos da comunidade. Se as sugestões não carregarem, toque em **Tentar novamente** para repetir a busca sem digitar de novo.

![Nenhum resultado na sua coleção. Não foi possível carregar as sugestões.](/img/docs/collection-retry/collection-retry-pt.png)

## Tags personalizadas

Adicione tags aos prompts favoritados para classificá-los.

### Adicionar tags

1. Clique em «**Gerenciar Tags**» na barra de ferramentas
2. Digite o nome da tag e escolha uma das **11 cores predefinidas** clicando no ponto colorido
3. Clique em «Adicionar»; depois de salvar, já é possível filtrar por essa tag na barra de filtros

### Gerenciar tags

Na janela «Gerenciar Tags» você pode:

- Renomear a tag
- Trocar a cor da tag (11 cores predefinidas)
- Excluir a tag

O nome não pode ficar vazio: se houver tags sem nome, o botão «Salvar» fica desativado. Excluir uma tag remove apenas a tag em si; os prompts e os favoritos não são afetados.

![Janela Gerenciar Tags](/img/docs/my-collection-tag.png)

Cada etiqueta deve ter um nome único. Se não houver resultados, remova os filtros para manter as palavras da busca.

Toque no aviso ao lado de Salvar para ir até o nome de etiqueta vazio ou repetido.

![Toque no aviso ao lado de Salvar para ir até o nome de etiqueta vazio ou repetido.](/img/docs/tag-validation.png)

### Atribuir tags a um prompt

Clique no ícone de tag do cartão (cinza quando não há tags) e marque na lista suspensa as tags que deseja vincular:

- É possível marcar várias tags ao mesmo tempo
- Ao fechar a lista suspensa, tudo é salvo automaticamente
- Se você ainda não tem nenhuma tag personalizada, clicar no ícone abre direto a janela «Gerenciar Tags»

## Ordenação por arrastar

Na visualização Minha coleção você pode arrastar para mudar a ordem dos cartões:

1. Arraste a alça à esquerda do cartão
2. Solte na posição desejada
3. A nova ordem é salva automaticamente (na versão online, no servidor; na offline, no navegador)

Com um filtro ativo, o arrastar muda apenas a ordem relativa dos cartões visíveis. Se o salvamento falhar, o cartão volta à posição anterior e um aviso aparece. Usando o teclado, também é possível pegar o cartão com espaço/Enter, movê-lo com as setas e soltá-lo com espaço/Enter.

![Operação de arrastar e soltar](/img/docs/my-collection-drag.webp)

## Remover favoritos e itens indisponíveis

Clique no ícone de coração do cartão para remover o favorito. Se o autor original deixar de compartilhar um prompt da comunidade, o cartão mostra um aviso:

- **Salvar cópia privada**: copia o conteúdo desse prompt como um prompt privado seu e o remove dos favoritos
- **Remover dos favoritos**: remove apenas essa entrada

Itens indisponíveis sem cache local só podem ser removidos; não é possível convertê-los em privados.

## Documentação relacionada

- [Prompts personalizados](./user-prompts) - Criar e gerenciar prompts
- [Explicação da interface](./interface) - Busca e filtros
- [Gerenciamento de conta](./account) - Login e ajustes
