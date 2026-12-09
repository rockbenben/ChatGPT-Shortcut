---
sidebar_label: Perguntas frequentes
title: Perguntas frequentes do AI Short | Uso, otimização, uso comercial e privacidade
description: O AiShort é gratuito? Funciona em qualquer modelo? Pode ser usado comercialmente? Este guia responde a 14 perguntas frequentes sobre uso, otimização, níveis, licenças comerciais e privacidade de dados.
---

# Perguntas frequentes

## O AiShort é um gerador de prompts de IA?

Não. O AiShort é uma biblioteca de modelos de prompts **selecionados e organizados manualmente** por cenário, e não uma ferramenta que gera prompts automaticamente com um LLM. Cada prompt é filtrado e classificado por tags: basta copiar e colar em qualquer ferramenta de IA como ChatGPT / Claude / Gemini / DeepSeek. Se você procura uma ferramenta do tipo «gerar o prompt automaticamente a partir de uma necessidade», PromptPerfect e ChatGPT prompt generator são outra categoria de produto.

## O AiShort é gratuito? Preciso de uma API Key?

Totalmente gratuito, **sem API Key e sem cadastro**. Para navegar, pesquisar e copiar prompts não é preciso nenhuma conta.

Depois do cadastro, você desbloqueia favoritos com ordenação por arrastar, tags personalizadas, criação e gestão de prompts privados, compartilhamento e votação na comunidade, comentários, exportação de dados em JSON, sistema de níveis e outros recursos extras — também de graça. Todo o código é aberto no [GitHub](https://github.com/rockbenben/ChatGPT-Shortcut).

Atenção: o AiShort só fornece os prompts; **se usar o modelo de IA escolhido custa dinheiro depende do seu provedor de IA** (por exemplo, a versão gratuita ou paga do ChatGPT, a cobrança por API etc.).

## Quantos prompts já foram reunidos? Quais cenários são cobertos?

O AiShort reúne **mais de 5000 prompts**, divididos em duas bibliotecas:

- **Biblioteca selecionada**: filtrada manualmente, classificada em **25 tags de cenário** e totalmente traduzida em 18 idiomas. Tags cobertas: auxílio à escrita, TI/programação, artigo/relatório, SEO/marketing, funções corporativas, acadêmico/professor, educação/estudante, idioma/tradução, psicologia/social, treinamento mental, ferramentas de produtividade, terminal/interpretador, debate/discurso, crítica/avaliação, curiosidades, enciclopédia da vida, saúde médica, consultor financeiro, música e arte, filosofia/religião, texto/palavras, jogos divertidos, consultor profissional etc.
- **[Biblioteca da comunidade](./community)**: a grande maioria do conteúdo, com contribuições contínuas dos usuários, ordenação por popularidade ou novidades e suporte a busca e filtros; os cenários são mais específicos e amplos do que os da biblioteca selecionada.

Se não encontrar o que procura na biblioteca selecionada, pesquise novamente na biblioteca da comunidade.

## Quais modelos de IA são suportados? O mesmo prompt funciona em modelos diferentes?

Os prompts do AiShort são genéricos e **funcionam em qualquer contexto em que seja possível escrever um prompt**: não apenas páginas de chat, mas também ferramentas de programação como o Cursor, chamadas de API, agentes de IA e afins. Estes são os modelos conversacionais mais comuns:

- Internacionais: ChatGPT, Gemini, Claude, Grok
- China continental: DeepSeek, Tongyi Qianwen, ERNIE Bot, Doubao, Kimi, ChatGLM, Spark Desk, Tencent Yuanbao
- Plataformas de API: OpenRouter, SiliconFlow, Groq

A lista completa está em [Primeiros passos → Modelos de IA mais usados](./getting-started#modelos-de-ia-mais-usados).

**Compatibilidade entre modelos**: os prompts de texto praticamente não dependem do modelo. Em tarefas genéricas como escrever, traduzir, programar ou responder perguntas, o mesmo prompt produz resultados válidos nos principais modelos de linguagem, e cada prompt do AiShort não vem vinculado a um modelo específico por padrão. A única exceção são os prompts de geração de imagens (Midjourney / Stable Diffusion / DALL·E), que precisam ser ajustados conforme a sintaxe de cada serviço.

## Por que os prompts estão em inglês?

Os modelos de IA entendem melhor o inglês e produzem respostas mais estáveis. Os prompts em português também funcionam, mas, ao repetir várias vezes o mesmo prompt em português, os resultados variam mais. Para cenários importantes, recomenda-se usar inglês.

> 💡 Quer a resposta em português? Adicione `respond in Portuguese` ao final do prompt.

## Preciso digitar o prompt toda vez?

**Chamadas de API**: defina o prompt como `system prompt` e ele passa a valer automaticamente nas conversas seguintes.

**Versão web**: se você não trocar de conversa, o ChatGPT lembra do prompt atual. Se as respostas começarem a se desviar, é que ele «esqueceu»: basta colar o prompt novamente.

**Dica**: salve as conversas de uso frequente nos favoritos do navegador ou guarde os prompts que mais usa na [Minha coleção](./my-collection) para abri-los direto na próxima vez.

## Como escolher o prompt certo?

Pense ao contrário, partindo do resultado que você quer: para escrever um artigo, use a tag [`write`](/?tags=write) ou [`article`](/?tags=article); para escrever código, [`code`](/?tags=code) ou [`interpreter`](/?tags=interpreter); para traduzir, [`language`](/?tags=language); para jogos de interpretação, [`games`](/?tags=games); se não conhece as tags, pesquise direto por palavra-chave ou clique em «Mais» para ver todas. Cada cartão mostra a popularidade (número de cópias); quanto mais copiado, em geral mais confiável é o prompt.

## Por que não encontro prompts relacionados na busca?

A busca da página inicial cobre a **biblioteca de prompts selecionados**; com login, ela também pesquisa seus favoritos e prompts personalizados. Quando não há resultados na página inicial, o AiShort pesquisa automaticamente nos [prompts da comunidade](./community) e indica a origem desses resultados; você também pode pesquisar direto na página da comunidade, onde **não é necessário fazer login**.

Se não houver resultados em nenhum dos dois, tente uma palavra-chave mais curta ou remova o filtro de tags: com tags selecionadas, a busca fica limitada a elas.

## O que fazer quando a IA gera informações falsas?

Às vezes a IA «alucina» e produz informações que parecem razoáveis mas estão erradas. Como agir:

1. **Confirme os dados principais**: especialmente números, citações e código
2. **Refine em várias rodadas**: peça à IA que revise e melhore a própria resposta
3. **Compare com outras fontes**: valide as conclusões importantes com outros prompts ou outros modelos

Um prompt adequado reduz as alucinações da IA.

## O que fazer se o resultado do prompt não for bom?

Não troque de prompt de imediato: ajuste primeiro por estes caminhos:

1. **Deixe as variáveis concretas**: preencha os `[marcadores]` com «Preencher variáveis» na página de detalhes, acrescente detalhes como estilo, extensão, domínio ou perfil do público e copie o «conteúdo preenchido»
2. **Peça à IA que otimize**: diante de uma resposta que não agrada, pergunte «deixe mais X» ou «reescreva no estilo Y»; a IA costuma chegar ao objetivo em uma ou duas rodadas, e você também pode pedir que ela avalie a própria resposta e a melhore
3. **Troque de modelo para comparar**: teste o mesmo prompt em outro modelo (Claude / ChatGPT / Gemini / DeepSeek etc.); cada modelo tem seus pontos fortes e a diferença pode ser grande
4. **Experimente a comunidade**: nos [prompts da comunidade](./community) pode haver uma versão mais adequada, e você também pode compartilhar ali seus bons prompts
5. **Envie sua opinião**: encontrou um problema ou tem uma sugestão? Escreva em [Feedback](https://www.aishort.top/pt/feedback)

## Como faço backup dos meus prompts?

1. Entre em «Minha Conta» → «Gerenciamento de Dados»
2. Clique em «Exportar Dados» e o sistema gera e baixa automaticamente um arquivo JSON

A exportação inclui prompts, favoritos, ordenação e tags personalizadas. Para restaurar, em «Gerenciamento de Dados» clique em «Importar dados» ou arraste o arquivo JSON (as regras de mesclagem estão em [Prompts personalizados → Importar prompts](./user-prompts#importar-prompts)).

> A importação da versão online restaura apenas prompts e favoritos; os campos de ordenação e tags são mantidos como backup e não sobrescrevem sua ordenação nem suas tags atuais.

## Posso usar os prompts do AiShort em projetos comerciais?

Sim, mas a licença depende do caso:

1. O conteúdo do [Awesome ChatGPT Prompts](https://github.com/f/awesome-chatgpt-prompts) segue a licença **CC0 de domínio público**, sem nenhuma restrição
2. O conteúdo próprio do AiShort e as contribuições da comunidade usam por padrão a licença aberta **CC BY-SA 4.0**: uso comercial, redistribuição e adaptação são permitidos, desde que se mantenha a atribuição ao AiShort / ao autor original e se permita o mesmo aos usos derivados
3. Os **conteúdos gerados pela IA a partir de um prompt** seguem os termos de serviço do seu provedor de IA (OpenAI / Anthropic / Google etc.); na maioria dos casos, pertencem a você
4. A exceção são os pouquíssimos itens cuja descrição indica expressamente «apenas uso pessoal»

## Como subir de nível? Para que serve?

O nível é calculado automaticamente pelo **número de prompts que você compartilhou publicamente na comunidade**. São 10 níveis (L0–L9, exibidos na página como L00–L09), de Explorador Novato a Pó Estelar, com limites de 0 / 1 / 3 / 8 / 18 / 35 / 60 / 100 / 160 / 260 prompts.

- O selo de nível no topo de «Minha coleção» na página inicial e a página [Minha Conta](./account#meu-nível) mostram o nível atual e o progresso de subida
- O nível é apenas uma conquista da comunidade: não afeta o uso, os favoritos nem a exportação de prompts

## Copiar prompts no AiShort expõe meus dados?

Não. Os prompts do AiShort são empacotados como JSON estático nos recursos do site e **a cópia acontece na área de transferência local do seu navegador**.

**O que você preenche nos marcadores entre colchetes e as respostas que a IA devolve** trafegam diretamente entre você e a plataforma de IA escolhida (ChatGPT / Claude / Gemini / DeepSeek etc.); o AiShort não tem acesso a isso.

Vale esclarecer: ao copiar um **prompt selecionado**, é enviado ao backend um **evento de contagem anônimo** (POST `/cards/<id>/copy`), apenas para as estatísticas de popularidade (o «número de cópias» exibido no cartão). **Só o ID do cartão é enviado**: não inclui o conteúdo que você preencheu, nem dados pessoais, nem se vincula à sua identidade. As cópias de prompts da comunidade não são contabilizadas.

**Com a conta conectada**, a lista de favoritos, os prompts personalizados e as contribuições na comunidade são sincronizados com o backend para a sincronização entre dispositivos e podem ser exportados em JSON quando quiser.

O site online também registra de forma anônima a origem das visitas (por exemplo, de quais serviços de IA elas vêm) e o número de visitas de página para melhorar o produto, não para identificar pessoas. A extensão de navegador guarda as preferências e o estado de login no armazenamento local da extensão e não lê o conteúdo das páginas que você visita. Mais detalhes na [Política de Privacidade](../privacy-policy).

## Documentação relacionada

- [Primeiros passos](./getting-started) - Uso básico
- [Minha coleção](./my-collection) - Favoritos e gerenciamento de tags
- [Prompts da comunidade](./community) - Descobrir e compartilhar
- [Gerenciamento de conta](./account) - Login, nível e gerenciamento de dados
