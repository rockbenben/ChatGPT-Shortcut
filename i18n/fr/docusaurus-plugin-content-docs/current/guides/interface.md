---
sidebar_label: Guide de l'interface
title: Guide de l'interface AI Short | Filtres par étiquettes et recherche intelligente
description: "Maîtrisez l'interface d'AI Short : disposition de la page d'accueil, filtres par étiquettes, recherche par mots-clés, détails des cartes et remplissage des variables, pour trouver rapidement le prompt qu'il vous faut."
---

# Guide de l'interface

La page d'accueil d'AI Short se divise de haut en bas en quatre blocs : **la zone de marque**, **la barre de filtres par catégorie**, **le champ de recherche** et **la liste de cartes de prompts**. Une fois connecté, s'y ajoutent le changement de vue, la création de prompts et le menu du compte. Cette section explique comment les utiliser pour trouver rapidement le contenu recherché.

![](/img/docs/interface-home.png)

## Zone de marque

En haut de la page figurent le nom de la marque, un slogan et les modèles pris en charge (ChatGPT, DeepSeek, Claude, Gemini, etc.). Juste en dessous se trouvent les boutons d'accès :

- **Non connecté** : « Prompts communautaires » + « Se connecter »
- **Connecté** : changement de vue (« Explorer » ⇄ « Ma Collection »), « Créer un prompt », et à droite le menu de paramètres (« Mon Compte », « Se déconnecter »)

> 💡 AiShort permet de parcourir, rechercher et copier tous les prompts sélectionnés sans se connecter. La connexion ne sert qu'à collectionner, créer, synchroniser et partager.

## Filtrage par catégorie

Filtrez les prompts par domaine et par fonction. Les 8 catégories les plus utilisées sont affichées par défaut ; les autres se trouvent sous « **Plus (17)** », et un clic déploie les 25 étiquettes au complet.

- Cliquez sur « **Tout** » pour effacer le filtre d'étiquettes
- Une fois une étiquette sélectionnée, « **Effacer les filtres (n)** » apparaît à gauche pour vider d'un coup les étiquettes et le mot-clé
- Lorsque **2 étiquettes ou plus** sont sélectionnées, un commutateur **OR / AND** apparaît en haut à droite :
  - **OR** (par défaut) : affiche les prompts correspondant à au moins une étiquette
  - **AND** : n'affiche que les prompts correspondant à toutes les étiquettes

Sur mobile, la ligne d'étiquettes défile horizontalement ; une fois « Plus » déployé, les étiquettes passent à la ligne.

![](/img/docs/interface-filter.png)

## Recherche par mots-clés

La recherche couvre le titre, la description, le contenu et les remarques des prompts.

- Sur ordinateur, appuyez sur **`Ctrl + K`** (`⌘ + K` sur macOS) pour placer le focus dans le champ de recherche, et sur `Esc` pour en sortir
- Sur la page d'accueil, la recherche porte sur les **prompts sélectionnés** ; une fois connecté, elle couvre aussi vos **favoris** et vos **prompts personnalisés**
- Si des étiquettes sont sélectionnées, la recherche se limite à ces étiquettes
- Les résultats de recherche et de filtrage sont triés par **popularité de copie**
- Si la page d'accueil ne trouve rien, une seconde recherche est lancée automatiquement dans les [Prompts communautaires](./community) ; les résultats de la communauté indiquent leur source

![](/img/docs/interface-search.png)

> Un échec de recherche (réseau ou service indisponible) et l'absence de résultat sont deux états distincts : en cas d'échec, « Échec du chargement des données » s'affiche avec un bouton « Réessayer », sans faire semblant de n'avoir rien trouvé.

## Cartes de prompts

Par défaut, les prompts sélectionnés suivent l'ordre de recommandation éditoriale ; après une recherche ou un filtrage, ils sont triés par popularité de copie.

### Informations de la carte

Chaque carte affiche le titre, la description, les étiquettes et le lien de la source. L'icône de flamme et le chiffre en haut à droite correspondent à la popularité cumulée de copie ; les prompts communautaires affichent en plus l'auteur et le nombre de votes positifs/négatifs.

### Voir les détails

- Cliquez n'importe où sur la carte pour ouvrir la **fenêtre de détails** : contenu complet, traduction, remarques, remplissage des variables et copie immédiate
- Cliquez sur le titre de la carte pour accéder à la **page de détail** : en plus du contenu, vous y trouverez des recommandations associées, une FAQ, un bouton de partage et une zone de discussion

![](/img/docs/prompt-card.webp)

### Copier un prompt

Cliquez sur le bouton « **Copier** » en bas de la carte ou sur la page de détail. Pour un prompt contenant des `[espaces réservés]`, complétez d'abord les champs via « Remplir les variables », puis utilisez « Copier rempli ».

### Ajouter un prompt aux favoris

Une fois connecté, une icône de cœur apparaît sur chaque carte : cliquez dessus pour ajouter le prompt à [Ma Collection](./my-collection).

## Chargement de la liste

La liste des prompts sélectionnés **charge automatiquement la suite lorsque vous faites défiler vers le bas**, sans pagination manuelle. En cas d'échec, « Échec du chargement des données » et un bouton « Réessayer » apparaissent en bas de la liste.

Le bouton de partage flottant en bas à droite de la page permet de recommander AiShort à vos amis : partage système, copie du lien, X, Telegram, LinkedIn, WhatsApp, Facebook, Reddit et Weibo.

## Vue Ma Collection

Une fois connecté, basculez sur « **Ma Collection** » : la disposition diffère de la vue « Explorer ». En haut s'affichent vos statistiques et votre badge de niveau ; en dessous, le filtre par type, les étiquettes personnalisées et le champ de recherche. Voir [Ma Collection](./my-collection) pour le détail.

## Documentation associée

- [Bien commencer](./getting-started) - Méthodes d'utilisation de base
- [Ma Collection](./my-collection) - Favoris, étiquettes et tri
- [Prompts communautaires](./community) - Découvrir et partager
