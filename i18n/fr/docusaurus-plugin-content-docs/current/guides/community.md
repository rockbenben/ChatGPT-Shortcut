---
sidebar_label: Prompts communautaires
title: Communauté AI Short | Découvrir et partager des prompts IA de qualité
description: Découvrez les prompts IA sélectionnés par la communauté ! Filtrez les contenus de qualité grâce aux votes, partagez vos idées pour gagner en visibilité, ou gardez-les privés pour vous seul.
---

# Prompts communautaires

Les prompts communautaires sont partagés par les utilisateurs : c'est ici que vous trouverez l'inspiration, et que vous pourrez partager vos propres idées. Le **mécanisme de vote** fait émerger les meilleurs contenus — les prompts jugés utiles sont vus par davantage de personnes, les moins bons descendent peu à peu.

![](/img/docs/community-page.png)

## Accéder à la communauté

- Cliquez sur « **Prompts communautaires** » dans la zone de marque de la page d'accueil
- ou sur « Prompts communautaires » dans la barre de navigation supérieure
- ou ouvrez directement `/community-prompts`

## Parcourir et trier

La liste affiche 16 éléments par page, avec deux tris possibles :

- **Les plus récents** : voir les partages les plus récents (par défaut)
- **Les plus votés** : voir les prompts ayant reçu le plus de votes positifs

La pagination en bas permet de saisir directement un numéro de page. La recherche est accessible sans connexion et porte sur tous les prompts publics de la communauté.

## Cartes de prompts

Les cartes communautaires affichent l'auteur, les votes positifs et négatifs, les étiquettes et un aperçu du contenu. Cliquez sur le titre pour accéder à la page de détail ; un clic sur la carte ouvre d'abord une fenêtre d'aperçu ; une fois connecté, vous pouvez mettre en favori ou voter.

## Mécanisme de vote

Les votes positifs et négatifs déterminent la visibilité des prompts :

- **J'aime** : faire découvrir les contenus de qualité à davantage de personnes
- **Je n'aime pas** : au-delà d'un certain seuil de votes négatifs, le prompt est masqué

**Lien avec les favoris** : ajouter un prompt communautaire en favori lui attribue automatiquement un vote positif.

![État des boutons de vote](/img/docs/community-vote.png)

> Le vote est réservé aux utilisateurs connectés ; pour un même prompt, le vote le plus récent fait foi. Cliquer sur voter sans être connecté ouvre directement la fenêtre de connexion.

## Page de détail

L'adresse de la page de détail ressemble à `/community-prompt?id=123` et contient :

- le titre, l'auteur, le nombre de caractères et l'estimation de tokens
- les remarques de l'auteur et le contenu complet du prompt
- « **Remplir les variables** » : si le prompt contient des `[espaces réservés]`, ils se remplissent directement et le contenu rempli se copie
- les boutons J'aime / Je n'aime pas, favori et partage
- la zone de discussion

Dans l'interface en chinois, les prompts chinois de la communauté s'affichent automatiquement en chinois simplifié ou traditionnel selon le cas.

## Zone de discussion

En bas de la page de détail se trouve la zone de discussion : une fois connecté, vous pouvez publier des commentaires et répondre aux autres (emojis et GIF pris en charge). Les commentaires sont paginés, et les brouillons sont enregistrés automatiquement dans le navigateur : fermer la page par erreur ne les fait pas perdre.

Après publication d'un commentaire, l'assistant IA d'AiShort peut répondre automatiquement ; la page affiche alors la progression « L'IA répond ».

## Prompts privés

Pour une idée que vous ne souhaitez pas rendre publique, passez le prompt en privé :

- désactivez « Partager dans la communauté » à la création ou à la modification
- un prompt privé est visible de vous seul
- l'état public/privé peut être changé à tout moment ; après désactivation du partage, les entrées favorites des autres affichent « L'auteur a cessé de partager »

## Documentation associée

- [Prompts personnalisés](./user-prompts) - Créer et gérer des prompts
- [Ma Collection](./my-collection) - Favoris et gestion des étiquettes
- [Guide de l'interface](./interface) - Recherche et filtres de la page d'accueil
