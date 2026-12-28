---
sidebar_label: Ma Collection
title: AI Short Ma Collection | Catégories d'étiquettes et tri par glisser-déposer
description: Collectionnez vos prompts IA préférés et organisez-les grâce à des étiquettes personnalisées. Tri par glisser-déposer et recherche pour bâtir une bibliothèque de prompts sur mesure.
---

# Ma Collection

Une fois connecté, la vue **Ma Collection** vous permet d'organiser vos prompts préférés comme des marque-pages : tri par glisser-déposer, étiquettes personnalisées, filtrage par étiquette, pour les retrouver rapidement. Les prompts que vous créez y apparaissent également.

:::tip[Version en ligne et version hors ligne]

Dans la version en ligne, les favoris sont stockés sur le serveur (connexion requise) ; dans la [version de déploiement hors ligne](../deploy/offline), ils sont stockés dans le navigateur (localStorage, sans connexion), pour des fonctionnalités globalement identiques.

:::

## Changement de vue

Le bouton de changement de vue en haut de la page propose deux modes :

- **Explorer** : parcourir les prompts sélectionnés publics
- **Ma Collection** : afficher vos favoris et vos prompts personnalisés

Le navigateur mémorise votre choix et rouvre automatiquement la dernière vue à la prochaine visite. Vous pouvez aussi forcer la vue via les liens `/?view=explore` et `/?view=collection`.

![Vue Ma Collection](/img/docs/my-collection-view.webp)

## Aperçu des favoris

Sur ordinateur, les statistiques et le badge de niveau figurent en haut de la collection.

- quatre statistiques : **Total** / **Mes Prompts** / **Favoris** / **Étiquettes personnalisées**
- un **badge de niveau** (L0–L9, affiché L00–L09) — il progresse selon le **nombre de prompts que vous avez partagés publiquement** ; cliquez dessus pour consulter le détail dans [Mon Compte](./account)

## Ajouter un favori

Cliquez sur l'icône de cœur « Favoris » d'une carte ou d'une page de détail pour ajouter le prompt à Ma Collection.

Collectionner un prompt communautaire lui attribue automatiquement un vote positif, ce qui aide les contenus de qualité à gagner en visibilité.

## Filtrer et rechercher

La barre d'outils en haut de la vue favoris permet de retrouver rapidement un contenu :

- commutateur à trois positions **Tout / Prompts / Favoris**, pour filtrer par type
- cliquez sur une puce d'étiquette personnalisée pour filtrer par étiquette (une seule étiquette active à la fois ; cliquez de nouveau pour annuler)
- le champ de recherche retrouve par mot-clé (sur ordinateur, **`Ctrl + K`** place le focus, `Esc` en sort)

Sans filtre actif, si votre collection ne contient aucun résultat, la recherche porte d’abord sur les prompts sélectionnés, puis sur ceux de la communauté. Si les suggestions ne se chargent pas, sélectionnez **Réessayer** pour relancer la recherche sans rien ressaisir.

![Aucun résultat dans votre collection. Impossible de charger les suggestions.](/img/docs/collection-retry/collection-retry-fr.png)

## Étiquettes personnalisées

Ajoutez des étiquettes aux prompts de vos favoris pour mieux les classer.

### Ajouter une étiquette

1. Cliquez sur « **Gérer les étiquettes** » dans la barre d'outils
2. Saisissez le nom de l'étiquette, puis cliquez sur une pastille de couleur pour choisir parmi **11 couleurs prédéfinies**
3. Cliquez sur « Ajouter » : une fois enregistrée, l'étiquette est disponible dans la barre de filtres

### Gérer les étiquettes

Dans la fenêtre « Gérer les étiquettes », vous pouvez :

- modifier le nom d'une étiquette
- changer sa couleur (11 couleurs prédéfinies)
- supprimer une étiquette

Le nom d'une étiquette ne peut pas être vide ; si une étiquette est vide, le bouton « Enregistrer » est désactivé. Supprimer une étiquette ne retire que l'étiquette : les prompts et les favoris ne sont pas affectés.

![Fenêtre de gestion des étiquettes](/img/docs/my-collection-tag.png)

Chaque étiquette doit avoir un nom unique. Si la recherche ne donne rien, retirez les filtres pour conserver les mots-clés.

Touchez le message près du bouton Enregistrer pour accéder au nom de tag vide ou en double.

![Touchez le message près du bouton Enregistrer pour accéder au nom de tag vide ou en double.](/img/docs/tag-validation.png)

### Attribuer des étiquettes à un prompt

Cliquez sur l'icône d'étiquette d'une carte (grise en l'absence d'étiquette), puis cochez les étiquettes à associer dans la liste déroulante :

- plusieurs étiquettes peuvent être cochées simultanément
- la fermeture de la liste enregistre automatiquement
- tant qu'aucune étiquette personnalisée n'existe, cliquer sur l'icône d'étiquette ouvre directement la fenêtre « Gérer les étiquettes »

## Tri par glisser-déposer

Dans la vue Ma Collection, l'ordre des cartes se modifie par glisser-déposer :

1. Faites glisser la poignée située à gauche de la carte
2. Déposez la carte à l'emplacement souhaité
3. Le nouvel ordre est enregistré automatiquement (sur le serveur pour la version en ligne, dans le navigateur pour la version hors ligne)

Lorsqu'un filtre est actif, le glisser-déposer ne modifie que l'ordre relatif des cartes visibles. En cas d'échec d'enregistrement, la position revient automatiquement à l'état d'avant le déplacement, avec un message d'alerte. Les utilisateurs au clavier peuvent aussi saisir une carte avec Espace/Entrée, la déplacer avec les flèches, puis la déposer avec Espace/Entrée.

![Opération de tri par glisser-déposer](/img/docs/my-collection-drag.webp)

## Retirer des favoris et entrées invalides

Cliquez sur l'icône de cœur d'une carte pour la retirer des favoris. Lorsque l'auteur d'un prompt communautaire a cessé de le partager, la carte affiche une barre d'information :

- **Enregistrer une copie privée** : copie le contenu du prompt dans un prompt privé qui vous appartient, puis retire le favori
- **Retirer des favoris** : retire uniquement ce favori

Une entrée invalide sans cache local ne peut qu'être retirée, sans conversion en privé.

## Documentation associée

- [Prompts personnalisés](./user-prompts) - Créer et gérer des prompts
- [Guide de l'interface](./interface) - Recherche et filtres
- [Gestion du compte](./account) - Connexion et paramètres
