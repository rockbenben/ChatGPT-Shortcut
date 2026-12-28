---
sidebar_label: Guide de l'interface
title: Guide de l'interface AI Short | Filtres par étiquettes et recherche intelligente
description: "Maîtrisez l'interface d'AI Short : disposition de la page d'accueil, filtres par étiquettes, recherche par mots-clés, détails des cartes et remplissage des variables, pour trouver rapidement le prompt qu'il vous faut."
---

# Guide de l'interface

La page d’accueil affiche l’en-tête, le **champ de recherche**, les **filtres par catégorie**, puis les **fiches de prompts**.

![](/img/docs/interface-home.png)

## En-tête

Les actions de l’en-tête dépendent de votre connexion.

- **Non connecté** : « Prompts communautaires » + « Se connecter »
- **Connecté** : changement de vue (« Explorer » ⇄ « Ma Collection »), « Créer un prompt », et le menu de paramètres (« Mon Compte », « Se déconnecter »)

> 💡 Vous pouvez parcourir, rechercher et copier les prompts sélectionnés et partager des liens sans vous connecter. Connectez-vous pour ajouter des favoris, créer des prompts ou synchroniser votre collection.

Sur mobile, une fois connecté, vous pouvez changer de vue, créer un prompt (+) ou ouvrir les réglages sur la même ligne. Le clavier se ferme après la recherche et le texte reste visible.

Pour partager un prompt, cliquez sur le titre de la carte, puis sur **Partager le lien** dans la page de détails.

## Recherche par mots-clés

La recherche couvre le titre, la description, le contenu et les remarques des prompts.

- Sur ordinateur, appuyez sur **`Ctrl + K`** (`⌘ + K` sur macOS) pour placer le focus dans le champ de recherche, et sur `Esc` pour en sortir
- Sur la page d'accueil, la recherche porte sur les **prompts sélectionnés** ; une fois connecté, elle couvre aussi vos **favoris** et vos **prompts personnalisés**
- Si des étiquettes sont sélectionnées, la recherche se limite à ces étiquettes
- Les résultats de recherche et de filtrage sont triés par **popularité de copie**
- Si la page d'accueil ne trouve rien, une seconde recherche est lancée automatiquement dans les [Prompts communautaires](./community) ; les résultats de la communauté indiquent leur source

La barre de recherche reste en place lorsque vous changez de vue. La liste des catégories se replie après la recherche et conserve votre sélection. Appuyez sur × dans le champ pour effacer uniquement le texte.

La recherche ignore les espaces en début et en fin de saisie et conserve ceux entre les mots. Valider uniquement des espaces efface la requête.

![](/img/docs/interface-search.png)

> Si le message **Échec du chargement** apparaît, cliquez sur **Réessayer** pour relancer la recherche.

Sur mobile, les résultats s’affichent sous les filtres. La page ne défile pas automatiquement. Faites défiler vers le bas si nécessaire.

![Bouton pour relancer une recherche dans la communauté après un échec](/img/docs/search-retry/search-retry-fr.png)

## Filtrage par catégorie

Filtrez les prompts par domaine et par fonction. Les 8 catégories les plus utilisées sont affichées par défaut ; les autres se trouvent sous « **Plus (17)** », et un clic déploie les 25 étiquettes au complet.

- Cliquez sur « **Tout** » pour effacer le filtre d'étiquettes
- Une fois une étiquette sélectionnée, « **Effacer les filtres (n)** » apparaît à gauche pour vider d'un coup les étiquettes et le mot-clé
- Lorsque **2 étiquettes ou plus** sont sélectionnées, un commutateur **Au moins une / Toutes** apparaît en haut à droite :
  - **Au moins une** (par défaut) : affiche les prompts correspondant à au moins une étiquette
  - **Toutes** : n'affiche que les prompts correspondant à toutes les étiquettes

Sur mobile, faites défiler les catégories horizontalement ou touchez la flèche pour déplier ou replier la liste.

![](/img/docs/interface-filter.png)

![Sur mobile, faites défiler les catégories horizontalement ou touchez la flèche pour déplier ou replier la liste.](/img/docs/interface-mobile.png)

## Cartes de prompts

Par défaut, les prompts sélectionnés suivent l'ordre de recommandation éditoriale ; après une recherche ou un filtrage, ils sont triés par popularité de copie.

### Informations de la carte

Chaque carte affiche le titre, la description, les étiquettes et le lien de la source. L'icône de flamme et le chiffre en haut à droite correspondent à la popularité cumulée de copie ; les prompts communautaires affichent en plus l'auteur et le nombre de votes positifs/négatifs.

### Voir les détails

- Cliquez dans le corps de la fiche pour afficher l’**aperçu**, remplir les variables ou copier le texte. Au clavier, placez le focus sur le titre et appuyez sur `Tab` puis `Entrée`.
- Cliquez sur le titre de la carte pour accéder à la **page de détail** : en plus du contenu, vous y trouverez des recommandations associées, une FAQ, un bouton de partage et une zone de discussion

![](/img/docs/prompt-card.webp)

### Copier un prompt

Cliquez sur **Copier** sur la fiche ou la page du prompt. Si le texte contient des variables entre crochets, sélectionnez **Remplir les variables**, saisissez vos valeurs et cliquez sur **Copier le résultat**.

### Ajouter un prompt aux favoris

Une fois connecté, une icône de cœur apparaît sur chaque carte : cliquez dessus pour ajouter le prompt à [Ma Collection](./my-collection).

## Chargement de la liste

La liste des prompts sélectionnés **charge automatiquement la suite lorsque vous faites défiler vers le bas**, sans pagination manuelle. En cas d'échec, « Échec du chargement » et un bouton « Réessayer » apparaissent en bas de la liste.

## Vue Ma Collection

Dans [Ma Collection](./my-collection), utilisez la barre de recherche en haut, puis filtrez par type ou par étiquette personnalisée.

## Documentation associée

- [Bien commencer](./getting-started) - Méthodes d'utilisation de base
- [Ma Collection](./my-collection) - Favoris, étiquettes et tri
- [Prompts communautaires](./community) - Découvrir et partager
