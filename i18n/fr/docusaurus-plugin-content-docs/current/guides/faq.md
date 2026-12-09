---
sidebar_label: FAQ
title: FAQ AI Short | Utilisation, optimisation, usage commercial et confidentialité
description: AiShort est-il gratuit ? Fonctionne-t-il sur tous les modèles ? Peut-on l'utiliser à des fins commerciales ? Ce guide répond à 14 questions fréquentes sur l'usage, l'optimisation, les niveaux, l'usage commercial et la confidentialité.
---

# FAQ

## AiShort est-il un générateur de prompts IA ?

Non. AiShort est une bibliothèque de modèles de prompts **sélectionnés et organisés** par scénario ; ce n'est pas un outil qui génère automatiquement des prompts à l'aide d'un LLM. Chaque prompt est filtré et classé par étiquette, prêt à être copié-collé dans n'importe quel outil de dialogue IA — ChatGPT / Claude / Gemini / DeepSeek, etc. Si vous cherchez un outil du type « générer un prompt à partir d'un besoin », PromptPerfect ou ChatGPT prompt generator relèvent d'une autre catégorie de produits.

## AiShort est-il payant ? Faut-il une clé API ?

Entièrement gratuit, **sans clé API et sans inscription**. Parcourir, rechercher et copier des prompts ne demande aucun compte.

Après inscription, vous débloquez des fonctions étendues — favoris et tri par glisser-déposer, étiquettes personnalisées, création et gestion de prompts privés, partage communautaire et vote, commentaires, export JSON des données, système de niveaux — toujours gratuitement. Tout le code est open source sur [GitHub](https://github.com/rockbenben/ChatGPT-Shortcut).

Attention : AiShort ne fournit que les prompts ; **la facturation éventuelle de l'appel au modèle d'IA dépend du service que vous utilisez** (par exemple version gratuite/payante de ChatGPT, facturation à l'API).

## Combien de prompts sont recensés ? Quels scénarios sont couverts ?

AiShort recense **plus de 5 000 prompts**, répartis en deux bibliothèques :

- **Bibliothèque sélectionnée** — filtrée manuellement, classée en **25 étiquettes de scénario**, avec des traductions complètes en 18 langues. Étiquettes couvertes : aide à l'écriture, IT/programmation, article/rapport, SEO, fonctions d'entreprise, académique/enseignant, éducation/étudiants, langue/traduction, psychologie/social, entraînement mental, outils de productivité, terminal/interpréteur, débat/discours, critique/évaluation, curiosités, encyclopédie de la vie, santé médicale, conseiller financier, musique et art, philosophie/religion, texte/mots, jeux amusants, consultant professionnel, etc.
- **[Bibliothèque communautaire](./community)** — la plus grande partie, alimentée en continu par les utilisateurs, triable par popularité ou par date de publication, avec recherche et filtres ; les scénarios y sont plus fins et plus larges que dans la sélection.

Si la bibliothèque sélectionnée ne donne pas de bon résultat, faites une recherche dans la bibliothèque communautaire.

## Quels modèles d'IA sont pris en charge ? Un même prompt fonctionne-t-il sur tous les modèles ?

Les prompts d'AiShort sont universels : **tout scénario où l'on peut saisir un prompt convient** — pas seulement les pages de dialogue, mais aussi les outils de programmation comme Cursor, les appels d'API, les agents IA, etc. Voici les modèles de dialogue courants :

- Internationaux : ChatGPT, Gemini, Claude, Grok
- Chine : DeepSeek, Tongyi Qianwen, Ernie Bot, Doubao, Kimi, ChatGLM, iFLYTEK Spark, Tencent Yuanbao
- Plateformes API : OpenRouter, SiliconFlow, Groq

Pour la liste complète, voir [Bien commencer → Modèles d'IA courants](./getting-started#modèles-dia-courants).

**Compatibilité entre modèles** : les prompts textuels ne dépendent globalement pas d'un modèle précis — rédaction, traduction, programmation, questions-réponses : un même prompt produit des résultats utiles sur les principaux grands modèles de langage, et par défaut aucun prompt d'AiShort n'est lié à un modèle particulier. La seule exception concerne les prompts d'image (Midjourney / Stable Diffusion / DALL·E), qui nécessitent une syntaxe adaptée à chacun.

## Pourquoi les prompts sont-ils en anglais ?

Les modèles d'IA comprennent mieux l'anglais et produisent des sorties plus stables. Les prompts en français fonctionnent aussi, mais répéter plusieurs fois un même prompt français donne des résultats plus variables. Pour les usages importants, l'anglais est recommandé.

> 💡 Vous voulez une réponse en français ? Ajoutez à la fin du prompt la phrase `respond in French`.

## Faut-il saisir le prompt à chaque fois ?

**Appels d'API** : définissez le prompt comme `system prompt` ; les conversations suivantes en bénéficient automatiquement.

**Version web** : tant que vous ne changez pas de conversation, ChatGPT se souvient du prompt en cours. Si les réponses commencent à dériver, c'est qu'il l'a « oublié » : collez-le à nouveau.

**Astuce** : enregistrez vos conversations habituelles en favoris du navigateur, ou rangez vos prompts fréquents dans [Ma Collection](./my-collection) pour les ouvrir directement la fois suivante.

## Comment choisir le bon prompt ?

Partez du résultat visé et remontez : pour rédiger un article, utilisez l'étiquette [`write`](/?tags=write) ou [`article`](/?tags=article) ; pour écrire du code, [`code`](/?tags=code) ou [`interpreter`](/?tags=interpreter) ; pour traduire, [`language`](/?tags=language) ; pour du jeu de rôle, [`games`](/?tags=games). Si les étiquettes ne vous parlent pas, cherchez directement par mot-clé, ou cliquez sur « Plus » pour voir toutes les étiquettes. Chaque carte affiche la popularité (nombre de copies) : les prompts les plus copiés sont généralement les plus sûrs en qualité.

## Pourquoi je ne trouve pas le prompt recherché ?

La recherche de la page d'accueil porte sur la **bibliothèque de prompts sélectionnés** ; une fois connecté, elle s'étend à vos favoris et à vos prompts personnalisés. Si la page d'accueil ne trouve rien, AiShort lance automatiquement une seconde recherche dans les [prompts communautaires](./community), et les résultats de la communauté indiquent leur source ; vous pouvez aussi chercher directement sur la page communautaire, où la recherche est **accessible sans connexion**.

Si vous ne trouvez rien dans les deux cas, essayez un mot-clé plus court, ou effacez les filtres d'étiquettes — des étiquettes sélectionnées limitent la recherche à ces étiquettes.

## Que faire si l'IA produit de fausses informations ?

L'IA peut parfois « halluciner » et produire des informations plausibles mais fausses. Pour y remédier :

1. **Vérifier les informations clés** : en particulier les données, les citations et le code
2. **Affiner en plusieurs tours** : demandez à l'IA de relire et d'améliorer sa réponse
3. **Croiser les vérifications** : validez les conclusions importantes avec d'autres prompts ou d'autres modèles

Un prompt adapté réduit les hallucinations de l'IA.

## Que faire si le résultat du prompt n'est pas satisfaisant ?

Ne changez pas immédiatement de prompt : commencez par ajuster dans ces directions :

1. **Précisez d'abord les variables** — complétez les `[espaces réservés]` du prompt via « Remplir les variables » sur la page de détail, en ajoutant le style, la longueur, le domaine, le profil du lecteur, puis copiez le « contenu rempli »
2. **Demandez à l'IA d'améliorer** : sur une réponse insatisfaisante, relancez avec « merci de rendre cela plus X » ou « réécris dans le style Y » — l'IA atteint souvent l'objectif en une ou deux itérations ; vous pouvez aussi lui demander d'évaluer sa propre réponse et de l'améliorer
3. **Comparez les modèles** : essayez le même prompt sur un autre modèle (Claude / ChatGPT / Gemini / DeepSeek, etc.) ; les modèles ont chacun leurs forces et les écarts peuvent être importants
4. **Essayez la communauté** : la page [Prompts communautaires](./community) contient peut-être une version plus adaptée — et n'hésitez pas à y partager vos bons prompts
5. **Signaler une suggestion** : un problème ou une idée d'amélioration ? [Donnez votre avis](https://www.aishort.top/fr/feedback)

## Comment sauvegarder mes prompts ?

1. Ouvrez « Mon Compte » → section « Gestion des données »
2. Cliquez sur « Exporter les données » : un fichier JSON est généré et téléchargé automatiquement

L'export contient les prompts, les favoris, l'ordre de tri et les étiquettes personnalisées. Pour restaurer, cliquez sur « Importer les données » dans « Gestion des données » ou glissez le fichier JSON (règles de fusion dans [Prompts personnalisés → Importer des prompts](./user-prompts#importer-des-prompts)).

> Dans la version en ligne, l'import ne restaure que les prompts et les favoris ; les champs d'ordre de tri et d'étiquettes sont conservés comme sauvegarde et n'écrasent pas votre tri ni vos étiquettes actuels.

## Les prompts d'AiShort peuvent-ils servir à des projets commerciaux ?

Oui, selon l'origine et la licence :

1. Les contenus issus d'[Awesome ChatGPT Prompts](https://github.com/f/awesome-chatgpt-prompts) relèvent du **domaine public CC0**, sans aucune restriction
2. Les contenus créés par AiShort et les contributions communautaires sont par défaut sous licence ouverte **CC BY-SA 4.0** — usage commercial, rediffusion et adaptation autorisés, à condition de conserver l'attribution AiShort / à l'auteur d'origine et d'autoriser la même ouverture en aval
3. Les droits sur **les contenus générés par l'IA à partir d'un prompt** sont régis par les conditions d'utilisation du fournisseur d'IA utilisé (OpenAI / Anthropic / Google, etc.) et vous reviennent dans la plupart des cas
4. Font exception les très rares fiches de prompt explicitement marquées « usage personnel uniquement »

## Comment monter de niveau ? À quoi cela sert-il ?

Le niveau est calculé automatiquement d'après le **nombre de prompts que vous avez partagés publiquement dans la communauté**, sur 10 niveaux (L0–L9, affichés L00–L09), d'Explorateur Novice à Poussière d'Étoiles, avec des seuils respectifs de 0 / 1 / 3 / 8 / 18 / 35 / 60 / 100 / 160 / 260 prompts.

- Le badge de niveau en haut de « Ma Collection » et la page [Mon Compte](./account#mon-niveau) affichent le niveau actuel et la progression
- Le niveau n'est qu'une distinction communautaire : il n'affecte ni l'utilisation, ni les favoris, ni l'export des prompts

## Copier un prompt avec AiShort expose-t-il mes données ?

Non. Les prompts d'AiShort sont empaquetés sous forme de JSON statique dans les ressources du site, et **l'action de copie s'effectue localement dans le presse-papiers de votre navigateur**.

Les **contenus que vous saisissez dans les espaces réservés** et **les réponses que l'IA vous donne** circulent directement entre vous et la plateforme d'IA choisie (ChatGPT / Claude / Gemini / DeepSeek, etc.) : AiShort ne les voit pas.

Précision utile : copier un **prompt sélectionné** envoie au back-end un **événement de comptage anonyme** (POST `/cards/<id>/copy`), uniquement pour mesurer la popularité de chaque prompt (le « nombre de copies » affiché sur la carte). **Seul l'ID de la carte est transmis** — pas le contenu que vous avez saisi, aucune information personnelle, aucune association à votre identité. La copie de prompts communautaires n'est pas comptée.

**Une fois connecté**, la liste des favoris, les prompts personnalisés et les contributions communautaires sont synchronisés avec le back-end pour le partage entre appareils, et exportables à tout moment en JSON.

Le site en ligne mesure également les sources de visites anonymes (par exemple les services d'IA d'origine) et le trafic des pages, pour améliorer le produit et sans identification des personnes. L'extension de navigateur stocke vos préférences et votre état de connexion dans le stockage local de l'extension, sans lire le contenu des pages que vous consultez. Pour plus de détails, voir la [Politique de confidentialité](../privacy-policy).

## Documentation associée

- [Bien commencer](./getting-started) - Méthodes d'utilisation de base
- [Ma Collection](./my-collection) - Favoris et gestion des étiquettes
- [Prompts communautaires](./community) - Découvrir et partager
- [Gestion du compte](./account) - Connexion, niveaux et gestion des données
