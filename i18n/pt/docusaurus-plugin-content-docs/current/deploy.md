---
sidebar_label: Implantação do projeto
title: Guia de implantação do AI Short | Configuração de Vercel/Docker em um clique
description: Implante rapidamente o projeto de prompts AI Short. Compatível com Vercel, Cloudflare e Docker, com configuração personalizada e atualização automática.
---

# Implantação do projeto

> **Para quem é este guia**: desenvolvedores que querem autoimplantar ou personalizar o AiShort. Para o uso comum, basta acessar o [aishort.top](https://www.aishort.top); não precisa ler este artigo.

## Escolha um modelo de implantação

Primeiro escolha uma forma de implantação conforme a sua necessidade:

| Forma                                          | Backend                          | Descrição                                                                                                                                                          |
| ---------------------------------------------- | -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Implantação padrão** (predeterminado)        | Reutiliza o backend compartilhado oficial | Depois do fork, você pode personalizar nome, descrição e prompts do site (veja [Configuração e personalização](./deploy/configuration)); login, favoritos, comunidade e sincronização já funcionam |
| **Versão de implantação offline**              | Sem backend; dados no navegador  | Intranets corporativas, redes governamentais e outros ambientes sem internet; não exige conta                                                                       |
| **Autoimplantação completa com backend**       | Backend próprio independente     | Exige sistema de contas próprio, controle total dos dados e comunidade privada                                                                                     |

Para as duas primeiras, basta seguir este artigo. Para a terceira, como o serviço de backend não é open source, [envie um e-mail ao desenvolvedor](mailto:qingwhat@gmail.com) explicando brevemente seu cenário de uso e a escala para obter um plano de implantação e suporte.

## Documentação de implantação

Dividida conforme o fluxo de implantação; consulte a que precisar:

- **[Implantação padrão](./deploy/standard)** — reutiliza o backend compartilhado oficial e aceita build local, Vercel, Cloudflare Pages e Docker.
- **[Versão de implantação offline](./deploy/offline)** — solução offline para intranets corporativas, redes governamentais e outros ambientes sem acesso à internet, sem backend nem conta.
- **[Configuração e personalização](./deploy/configuration)** — altere título, descrição e prompts do site e conecte um backend próprio.
- **[Ativar a sincronização de atualizações](./deploy/sync-updates)** — faça seu fork acompanhar automaticamente o projeto original e não fique para trás em recursos.
