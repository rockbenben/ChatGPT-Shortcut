---
sidebar_label: Prompts personalizados
title: Prompts personalizados do AI Short | Criar, editar e compartilhar
description: Crie seus próprios prompts de IA e guarde-os na sua conta para usar quando quiser. Compartilhe na comunidade ou mantenha tudo privado e exporte um backup em JSON.
---

# Prompts personalizados

Com a conta conectada, você pode criar seus próprios prompts e guardá-los na conta para ter sempre à mão. Os prompts personalizados aparecem na visualização «Minha coleção».

## Criar um prompt

1. Com a conta conectada, clique no botão «**Criar prompt**» no topo da página
2. Preencha o formulário da janela «Criar prompt»:
   - **Nome do prompt** (obrigatório): dê um nome ao prompt
   - **Conteúdo do prompt** (obrigatório): o texto do prompt; colchetes `[...]` são reconhecidos como variáveis
   - **Uso** (opcional): descreva brevemente para que serve o prompt, no máximo 100 caracteres
   - **Observações** (opcional): origem, versões em outros idiomas ou explicações complementares, no máximo 2000 caracteres
3. Abaixo do campo de conteúdo são exibidos em tempo real as **tags de variáveis**, a contagem de caracteres e uma estimativa de tokens; se o conteúdo for muito longo, o sistema sugere encurtar ou dividir
4. O interruptor de compartilhamento na parte inferior vem ativado por padrão; se desativar, o prompt fica visível só para você
5. Clique em «Criar prompt» para enviar

![Janela Criar prompt](/img/docs/user-prompts-create.png)

> 💡 **Exemplo**: um prompt «Assistente de relatórios semanais»:
> - **Nome do prompt**: Assistente de relatórios semanais
> - **Conteúdo do prompt**: Você é um assistente de redação profissional. Com base no conteúdo abaixo, redija o relatório semanal desta semana, com estrutura clara e destaque para o que é mais importante: [tarefas concluídas nesta semana]
> - **Uso**: transforma uma lista de tarefas em um relatório semanal estruturado
> - **Observações**: uso às segundas-feiras de manhã

## Editar um prompt

Na visualização Minha coleção, clique no botão de edição (lápis) do cartão do prompt que você criou para abrir a janela «Editar prompt», onde é possível:

- Alterar nome, conteúdo, uso e observações
- Mudar o estado de compartilhamento (público/privado)
- Clicar em «Salvar» para atualizar

Se o prompt já está compartilhado publicamente, as alterações também são atualizadas na comunidade.

![Interface de edição de prompts](/img/docs/user-prompts-edit.png)

## Excluir um prompt

Na visualização Minha coleção, clique no botão de excluir (lixeira) do cartão do prompt que você criou e confirme. A exclusão não pode ser desfeita, então tome cuidado.

## Compartilhar com a comunidade

Ao criar ou editar, o interruptor de compartilhamento na parte inferior controla a visibilidade:

- **Ativado (padrão)**: o prompt aparece na página de [prompts da comunidade](./community); outras pessoas podem vê-lo, votar e favoritar
- **Desativado**: prompt privado, visível só para você; um ícone de cadeado aparece ao lado do título do cartão

O estado de compartilhamento pode ser alternado quando quiser. Prompts públicos acumulam votos positivos e contam para o seu [nível](./account#meu-nível).

## Variáveis dentro do prompt

No conteúdo do prompt, coloque entre colchetes as partes que o usuário precisa completar, por exemplo `[tema]` e `[público-alvo]`:

- Ao criar ou editar, elas aparecem como «tags de variáveis» abaixo do campo
- A página de detalhes as transforma em campos «Preencher variáveis»; depois de preencher, é possível copiar o resultado final
- Prefira nomes de variável curtos e claros, para que o usuário entenda

## Exportar backup

1. Entre em «Minha Conta» → «Gerenciamento de Dados»
2. Clique no botão «**Exportar Dados**»
3. O sistema gera o arquivo JSON e o baixa automaticamente

A exportação inclui:

- Nome, conteúdo, uso, observações e estado de compartilhamento dos prompts
- Seus favoritos (favoritos de prompts selecionados + favoritos da comunidade)
- A ordenação dos favoritos e as tags personalizadas (salvas como campos de backup)

Recomendamos exportar um backup periodicamente para evitar perder dados.

## Importar prompts

Importe prompts e favoritos a partir de um arquivo JSON:

1. Entre em «Minha Conta» → «Gerenciamento de Dados»
2. Clique em «Importar dados» para escolher o arquivo, ou arraste o arquivo JSON direto para essa linha
3. O sistema combina os dados automaticamente:
   - **Mesmo ID** de um prompt existente: se o conteúdo mudou, é atualizado; se for idêntico, é ignorado
   - **Sem ID**: é importado como prompt novo (com o estado de compartilhamento do arquivo; se não houver, público)
   - **ID de outra pessoa**: é importado como prompt novo e forçado a privado
   - Favoritos: apenas adiciona; não sobrescreve os existentes
4. Ao concluir, os dados são atualizados automaticamente

> A importação da versão online restaura apenas prompts e favoritos; os campos de ordenação e tags personalizadas do arquivo exportado servem somente como backup e não sobrescrevem sua ordenação nem seu conjunto de tags atual.

### Trabalho em equipe

Fluxo recomendado para compartilhar prompts dentro de uma equipe:

1. **Filtrar e compartilhar**: depois de exportar, apague manualmente os favoritos que não quiser compartilhar ou mantenha só os prompts a compartilhar e envie o arquivo aos membros da equipe
2. **Importar**: cada membro importa em «Minha Conta → Gerenciamento de Dados»; prompts com ID de outra pessoa são convertidos automaticamente em privados e os dados de cada membro não se misturam
3. **Privacidade**: importar não publica nada; quando for necessário publicar, cada membro ativa o interruptor de compartilhamento por conta própria

## Documentação relacionada

- [Minha coleção](./my-collection) - Favoritos e gerenciamento de tags
- [Prompts da comunidade](./community) - Compartilhar e votar
- [Gerenciamento de conta](./account) - Login, nível e gerenciamento de dados
