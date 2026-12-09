---
sidebar_label: Configuration et personnalisation
title: Configuration et personnalisation AI Short | Titre, prompts, back-end personnalisé
description: Personnalisez AI Short — modifiez le titre et la description du site, ajoutez des prompts à la page d'accueil, connectez un back-end personnalisé, avec la description des artefacts de build et de la structure des modules API.
---

# Configuration et personnalisation

AI Short est open source : vous pouvez librement modifier le nom du site, sa description, les prompts, le back-end, etc.

## Titre et description du site

Modifiez `docusaurus.config.js` :

- `title` / `tagline` : titre et sous-titre du site
- `url` / `baseUrl` : adresse de déploiement
- `i18n` : langues et langue par défaut

Le titre SEO, la description et le slogan de la page d'accueil se trouvent dans `src/data/constants.tsx` (`TITLE`, `DESCRIPTION`, `SLOGAN`, `SITE_NAME`, etc.).

## Documentation et présentation

Modifiez les fichiers correspondants du répertoire `docs/` ; les traductions des autres langues se trouvent dans `i18n/<locale>/docusaurus-plugin-content-docs/current/`. La structure de la barre latérale est définie dans `sidebars.js`.

## Prompts de la page d'accueil

Les données sources se trouvent dans `src/data/prompt.json` — un tableau dont chaque objet stocke toutes les versions linguistiques sous les codes de langue `zh` / `en` / `ja`, etc. Pour ajouter un prompt, utilisez le format suivant :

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

- les valeurs de `tags` se trouvent dans `src/data/tags.tsx` ; ajouter une étiquette demande aussi sa traduction dans les 18 langues (`i18n/<locale>/code.json`)
- `website` est le lien de la source ; mettez `null` s'il n'y en a pas
- `weight` sert de poids de tri ; l'ordre par défaut de la page d'accueil dépend aussi de `ALL_IDS` dans `src/data/constants.tsx`

Après modification, exécutez `python CodeUpdateHandler.py` ; le script :

1. découpe et génère `src/data/prompt_<locale>.json` par langue
2. génère `src/data/cards/<id>_<locale>.json` pour chaque prompt et chaque langue (recommandations associées, méta-titre/description, FAQ, date de publication)
3. génère les ensembles de cartes par défaut (favoris / autres) dans `src/data/default/`
4. effectue la conversion simplifié/traditionnel avec OpenCC
5. génère les fichiers d'enveloppe de page d'accueil par langue `i18n/<locale>/docusaurus-plugin-content-pages/index.tsx` (la langue par défaut utilise directement `src/pages/index.tsx`)

![Pipeline de données : les données principales prompt.json sont découpées par langue via python CodeUpdateHandler.py, produisant les fichiers de prompts de chaque langue et les JSON de cartes de chaque id, avec conversion simplifié/traditionnel par OpenCC](/img/docs/data-pipeline.svg)

`src/data/meta_cards.json` est la source d'édition des titres/descriptions SEO de chaque prompt, et `src/data/meta_faqs.json` celle des FAQ des pages de détail ; les deux sont intégrés aux cartes correspondantes par langue par `CodeUpdateHandler.py`.

> **Remarque** : il est conseillé de choisir un `id` supérieur à 500 pour éviter tout conflit avec les ID de prompts existants ou de contenus communautaires. `CodeUpdateHandler.py` génère les données de carte, et les coques de page de détail sont générées par `scripts/genPromptPages.mjs` — les deux s'exécutent automatiquement via `scripts/generate.mjs` dans les hooks pre, sans création manuelle de fichiers de page. Un prompt personnalisé n'a par défaut ni méta-description sélectionnée ni données de commentaires.

## Artefacts générés au build

Les fichiers suivants sont générés par des scripts et **ne doivent pas être modifiés à la main** (la plupart figurent aussi dans `.gitignore`) :

| Artefact | Script de génération |
| --- | --- |
| `src/css/antd.dark.css` (styles antd clair et sombre) | `scripts/genAntdCss.mjs` |
| `src/pages/prompt/<id>.tsx` et les enveloppes par langue | `scripts/genPromptPages.mjs` |
| `src/data/communitySnapshot.json` (instantané de la première page communautaire) | `scripts/genCommunitySnapshot.mjs` |
| `src/data/community/` (corpus communautaire complet, branche de déploiement uniquement) | `scripts/genCommunityData.mjs` |
| `/community-data/*.json` (fragments de même origine) | `plugin-community-shards.js` (`postBuild`) |

`scripts/generate.mjs` est le seul point d'orchestration : `prestart` / `predev` / `pretypecheck` / `prebuild` / `predeploy` ne sont que `node scripts/generate.mjs [--prod]`. Le script ignore les générateurs absents de la branche courante, si bien que le même code fonctionne sur les branches `speed` / `main` / `offline`. En développement, l'instantané communautaire écrit par défaut un stub vide (sans réseau) ; seul `--prod` récupère les vraies données.

## Back-end personnalisé

Le projet se connecte par défaut à un back-end partagé (connexion, favoris, communauté, commentaires, synchronisation entre appareils en dépendent) ; `src/api` fournit un contrat d'interface complet à titre de référence. Le service back-end lui-même n'est pas open source ; pour un **auto-hébergement complet avec back-end**, voir [Choisir une forme de déploiement](../deploy#choisir-une-forme-de-déploiement).

Structure des modules API :

```
src/api/
├── index.ts        # point d'export unifié
├── config.ts       # configuration de l'URL de l'API
├── client.ts       # client Axios (avec intercepteurs d'authentification)
├── token.ts        # lecture/écriture du token (indépendant d'axios pour éviter son inclusion dans le bundle principal)
├── auth.ts         # API d'authentification (connexion/inscription/OAuth/sans mot de passe)
├── user.ts         # informations utilisateur
├── prompts.ts      # CRUD des prompts + recherche + vote
├── favorites.ts    # mise à jour incrémentale des favoris
├── myspace.ts      # données de mon espace (source de données principale)
├── comments.ts     # système de commentaires
├── homepage.ts     # données des cartes de la page d'accueil (tout est lu depuis le JSON statique, sans back-end)
└── sessionCache.ts # traces locales à effacer à la déconnexion (partagées par les trois chemins de déconnexion)
```

Mécanisme de cache : les données de l'API utilisent `lscache` combiné à ETag pour un cache intelligent — lorsque le serveur renvoie 304 Not Modified, le cache local est réutilisé, ce qui réduit les transferts. Les données de prompts de la page d'accueil sont empaquetées en JSON statique par langue, sans passer par le back-end.

## Thème et styles

- les tokens du thème Ant Design se trouvent dans `src/theme/antdTokens.mjs` et sont partagés par `src/theme/Root.tsx` (`ConfigProvider` à l'exécution) et `scripts/genAntdCss.mjs` (extraction statique au build)
- les variables CSS du site et les deux jeux de couleurs clair/sombre se trouvent dans `src/css/custom.css`
- après modification des tokens ou de l'usage des composants, exécutez `node scripts/genAntdCss.mjs --force` pour régénérer les styles, puis `yarn start` pour prévisualiser
