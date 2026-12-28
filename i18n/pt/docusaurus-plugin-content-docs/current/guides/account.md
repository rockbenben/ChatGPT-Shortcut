---
sidebar_label: Gerenciamento de conta
title: Gerenciamento de conta do AI Short | Login com Google e sem senha
description: Entre no AI Short com um clique pelo Google ou por link de e-mail sem senha e acesse seus favoritos. Conheça o progresso de nível, o gerenciamento de dados e a segurança da conta.
---

# Gerenciamento de conta

O AiShort pode ser usado sem login, mas **com a conta conectada** você pode favoritar os prompts de que gosta, criar os seus, compartilhá-los com a comunidade e sincronizá-los entre dispositivos. A seguir explicamos login, cadastro, página da conta e gerenciamento de dados.

## Métodos de login

Clique em «**Entrar**» na parte superior da página inicial para abrir a janela de login. Ela oferece dois modos e, além deles, o login com Google em um clique.

### Login com senha

Entre com seu **nome de usuário ou e-mail cadastrado** mais a senha. Se esqueceu a senha, clique em «Esqueceu a senha?» abaixo do campo.

Ao trocar o método de login, o nome de usuário ou e-mail digitado é mantido. Para redefinir a senha, use um e-mail válido cadastrado na conta.

### Login sem senha

1. Alterne para «**Por e-mail**» e insira o e-mail cadastrado (também aceita nome de usuário)
2. Clique em «**Obter link de login**»: o link é enviado para o seu e-mail
3. Abra o link do e-mail para entrar

Nada de senha para memorizar, ideal se você não faz login com frequência. O link expira, então clique nele o quanto antes.

### Login com Google

Clique no botão do Google na parte inferior da janela de login e conclua a autorização na janela que abrir. No primeiro acesso a conta é criada automaticamente.

![](/img/docs/account-login.png)

## Cadastro de conta

1. Na janela de login, clique em «**Cadastre-se agora**» para alternar para o cadastro
2. Preencha nome de usuário, e-mail e senha e marque que concorda com os «Termos de Serviço» e a «Política de Privacidade»
3. Clique em «Cadastre-se»; se tudo estiver certo, o login é feito automaticamente

![](/img/docs/account-register.png)

## Página Minha Conta

Com a conta conectada, clique no menu de ajustes da página inicial → «**Minha Conta**» para abrir a página da conta (você também pode acessar `/user` diretamente). A página se divide em três partes:

- **Cartão da conta**: avatar (inicial do nome de usuário), nome de usuário, e-mail e tipo de conta (Conta Google / Conta de e-mail)
- **Cartão de nível**: nível atual, progresso de subida e dica sobre o próximo nível
- **Estatísticas**: meus prompts, compartilhados, favoritos, tags personalizadas e um acesso rápido a «Minha coleção»

Abaixo ficam os cartões «Gerenciamento de Dados» e «Configurações de segurança».

![Página Minha Conta](/img/docs/account-profile.png)

### Alterar nome de usuário

Clique no ícone de edição ao lado do nome, digite o novo nome e pressione Enter ou o botão de salvar; com Esc você cancela.

### Meu nível

O nível é calculado automaticamente pelo **número de prompts que você compartilhou publicamente**. São 10 níveis (L0–L9, exibidos na página como L00–L09):

| Nível | Nome             | Prompts compartilhados publicamente necessários |
| ----- | ---------------- | ----------------------------------------------- |
| L0    | Explorador Novato | 0                                              |
| L1    | Bronze           | 1                                               |
| L2    | Prata            | 3                                               |
| L3    | Ouro             | 8                                               |
| L4    | Platina          | 18                                              |
| L5    | Diamante         | 35                                              |
| L6    | Safira           | 60                                              |
| L7    | Rubi             | 100                                             |
| L8    | Esmeralda        | 160                                             |
| L9    | Pó Estelar       | 260                                             |

O cartão de nível mostra o nível atual e o progresso «compartilhe mais N para subir ao próximo nível». Clique no cartão para abrir a janela «Ver todos os níveis», onde você pode consultar o nome, o requisito de desbloqueio e o progresso atual dos 10 níveis.

### Gerenciamento de Dados

- **Exportar prompts** — exporta prompts, favoritos, ordenação e tags personalizadas para um arquivo JSON (acima do botão aparece quantos prompts e favoritos estão incluídos)
- **Importar prompts** — clique no botão para escolher um arquivo JSON ou arraste o arquivo direto para a linha; o sistema combina os dados automaticamente (as regras estão em [Prompts personalizados → Importar prompts](./user-prompts#importar-prompts))
- **Limpar cache** — esvazia o cache local do navegador e sincroniza novamente com o servidor. Os favoritos e os prompts personalizados não são perdidos; use quando os dados não sincronizarem ou forem exibidos de forma estranha

### Configurações de segurança

- **Senha → Editar** — abre a janela de alteração; contas de e-mail precisam informar a senha atual primeiro, enquanto contas do Google apenas definem a nova senha
- **Esqueceu a senha?** — insira o e-mail cadastrado, clique em «Enviar e-mail de redefinição» e siga o link do e-mail
- **Sair** — encerra a sessão neste dispositivo e limpa o cache de sessão local

## Abrir a página da conta sem login

Se você acessar `/user` sem estar conectado, a página mostra «Entre para ver sua conta», com um botão de login e um atalho para voltar à página inicial. Se o carregamento falhar, aparece «Tentar novamente» em vez de mascarar o erro como página vazia.

## Documentação relacionada

- [Primeiros passos](./getting-started) - Uso básico
- [Minha coleção](./my-collection) - Gerenciamento de favoritos
- [Prompts personalizados](./user-prompts) - Criar e gerenciar
