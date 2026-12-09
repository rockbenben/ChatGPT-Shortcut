---
sidebar_label: Ativar a sincronização de atualizações
title: Sincronização do AI Short | Faça seu fork acompanhar o projeto original
description: Faça seu fork do AI Short acompanhar as atualizações do projeto original. Resolva o problema de o Vercel não avisar sobre novidades com o Sync fork do GitHub ou com uma mesclagem manual.
---

# Ativar a sincronização de atualizações

Ao implantar com um clique no Vercel, o Vercel **cria um repositório novo** em vez de fazer fork; por isso ele não percebe as atualizações do projeto original e o site fica preso em uma versão antiga. A solução é fazer fork primeiro e depois importar esse fork no Vercel:

1. Na página do projeto no GitHub, clique no botão **Fork** no canto superior direito
2. Abra a [página de novo projeto do Vercel](https://vercel.com/new), selecione o repositório que você acabou de forkear em Import Git Repository e implante
3. A partir daí, cada vez que sincronizar o projeto original, o Vercel reconstruirá automaticamente

## Sincronizar o código do projeto original

### Opção 1: sincronizar pela página do GitHub (recomendado)

1. Abra a página do repositório do seu fork
2. Acima da ramificação, clique em **Sync fork**
3. Clique em **Update branch**

Depois da sincronização, o Vercel dispara automaticamente uma implantação. É um recurso nativo do GitHub e não exige configurar Actions.

### Opção 2: mesclar manualmente no local

```bash
# adicionar o repositório original (só uma vez)
git remote add upstream https://github.com/rockbenben/ChatGPT-Shortcut.git

# buscar as atualizações do projeto original
git fetch upstream

# mesclar na sua ramificação (escolha main ou speedup/data-retrieval conforme a ramificação de implantação)
git checkout main
git merge upstream/main

# enviar para o seu fork
git push origin main
```

Você também pode consultar a [documentação do GitHub sobre como sincronizar um fork](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/working-with-forks/syncing-a-fork).

## Observações

- **Escolha da ramificação**: `main` é a base do código aberto (sem anúncios nem estatísticas), `speedup/data-retrieval` é a ramificação de implantação online e a versão offline usa `offline`. Sincronize a ramificação correspondente à sua forma de implantação.
- **Concentre suas personalizações**: se você alterar o título do site, os prompts ou a configuração, a sincronização com o projeto original pode gerar conflitos. Mantenha as alterações personalizadas em commits separados e, em caso de conflito, fique com as suas mudanças.
- **Não sincronize a `gh-pages`**: ela é a ramificação de artefatos de implantação e é atualizada automaticamente pelo Actions.
- Dê Star / Watch no projeto para saber das novas funcionalidades em primeira mão.
