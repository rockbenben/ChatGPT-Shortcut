---
sidebar_label: Prompts personnalisés
title: AI Short Prompts personnalisés | Création, édition et partage
description: Créez vos propres prompts IA et enregistrez-les sur votre compte pour les utiliser à tout moment. Partagez-les dans la communauté ou gardez-les privés, et sauvegardez vos données en un clic.
---

# Prompts personnalisés

Une fois connecté, vous pouvez créer vos propres prompts et les enregistrer dans votre compte pour les retrouver à tout moment. Les prompts personnalisés apparaissent dans la vue « Ma Collection ».

## Créer un prompt

1. Une fois connecté, cliquez sur le bouton « **Créer un prompt** » en haut de la page
2. Remplissez le formulaire de la fenêtre « Créer un prompt » :
   - **Nom du prompt** (obligatoire) : donnez un nom à votre prompt
   - **Contenu du prompt** (obligatoire) : le texte du prompt ; les crochets `[...]` sont interprétés comme des variables
   - **Utilisation** (facultatif) : décrivez brièvement ce que fait le prompt, 100 caractères maximum
   - **Remarques** (facultatif) : source, versions dans d'autres langues ou précisions complémentaires, 2 000 caractères maximum
3. Sous le champ de contenu s'affichent en temps réel les **étiquettes de variables**, le nombre de caractères et une estimation de tokens ; pour un contenu particulièrement long, un message conseille de le condenser ou de le scinder
4. L'interrupteur de partage en bas est activé par défaut — désactivez-le pour que le prompt reste visible de vous seul
5. Cliquez sur « Créer un prompt » pour valider

![Fenêtre de création d'un prompt](/img/docs/user-prompts-create.png)

> 💡 **Exemple de saisie** — un prompt « Assistant de rapport hebdomadaire » :
> - **Nom du prompt** : Assistant de rapport hebdomadaire
> - **Contenu du prompt** : Vous êtes un assistant de rédaction professionnel. Rédigez le rapport hebdomadaire de la semaine à partir du contenu ci-dessous, de manière claire et structurée, en mettant les points clés en avant : [tâches terminées cette semaine]
> - **Utilisation** : transformer un simple relevé en rapport hebdomadaire structuré
> - **Remarques** : à utiliser une fois par semaine, le lundi matin

## Modifier un prompt

Dans la vue Ma Collection, cliquez sur le bouton d'édition (crayon) de la carte d'un prompt que vous avez créé pour ouvrir la fenêtre « Modifier le prompt » :

- modifier le nom, le contenu, l'utilisation et les remarques
- changer l'état de partage (public/privé)
- cliquer sur « Enregistrer » pour mettre à jour

Si le prompt est déjà partagé publiquement, les modifications mettent aussi à jour le contenu dans la communauté.

![Interface de modification d'un prompt](/img/docs/user-prompts-edit.png)

## Supprimer un prompt

Dans la vue Ma Collection, cliquez sur le bouton de suppression (corbeille) de la carte d'un prompt que vous avez créé, puis confirmez. La suppression est irréversible : agissez avec prudence.

## Partager dans la communauté

À la création ou à la modification, l'interrupteur de partage en bas contrôle la visibilité :

- **Activé (par défaut)** : le prompt apparaît sur la page [Prompts communautaires](./community), où les autres utilisateurs peuvent le voir, voter et le mettre en favori
- **Désactivé** : prompt privé, visible de vous seul ; une icône de cadenas s'affiche à côté du titre de la carte

L'état de partage peut être changé à tout moment. Les prompts publics cumulent les votes positifs reçus et comptent dans votre [niveau](./account#mon-niveau).

## Variables dans un prompt

Dans le contenu du prompt, entourez de crochets les parties que l'utilisateur devra compléter, par exemple `[sujet]`, `[public cible]` :

- à la création et à la modification, elles sont listées sous le champ de saisie sous forme d'« étiquettes de variables »
- la page de détail les transforme en champs « Remplir les variables » : une fois remplis, le contenu final se copie directement
- choisissez des noms de variables courts et explicites, faciles à comprendre pour les utilisateurs

## Exporter une sauvegarde

1. Ouvrez « Mon Compte » → section « Gestion des données »
2. Cliquez sur le bouton « **Exporter les données** »
3. Un fichier JSON est généré et téléchargé automatiquement

L'export comprend :

- le nom, le contenu, l'utilisation, les remarques et l'état de partage des prompts
- vos favoris (favoris sélectionnés + favoris communautaires)
- l'ordre de tri des favoris et les étiquettes personnalisées (conservés comme champs de sauvegarde)

Il est conseillé d'exporter régulièrement une sauvegarde pour prévenir toute perte de données.

## Importer des prompts

Importez des prompts et des favoris depuis un fichier JSON :

1. Ouvrez « Mon Compte » → section « Gestion des données »
2. Cliquez sur « Importer les données » pour choisir un fichier, ou glissez directement le fichier JSON sur cette ligne
3. Les données sont fusionnées automatiquement :
   - **même ID** qu'un prompt existant : mise à jour si le contenu a changé, sinon ignoré
   - **sans ID** : importé comme nouveau prompt (selon l'état de partage indiqué dans le fichier, public par défaut)
   - **ID appartenant à quelqu'un d'autre** : importé comme nouveau prompt et forcement défini comme privé
   - favoris : ajout uniquement, sans écraser les favoris existants
4. Une fois l'import terminé, les données sont actualisées automatiquement

> Dans la version en ligne, l'import ne restaure que les prompts et les favoris ; les champs d'ordre de tri et d'étiquettes personnalisées du fichier exporté ne servent qu'à la sauvegarde et n'écrasent pas votre classement ni votre système d'étiquettes actuels.

### Travail en équipe

Flux recommandé pour partager des prompts au sein d'une équipe :

1. **Filtrer et partager** : après l'export, supprimez manuellement les favoris inutiles ou ne conservez que les prompts à partager, puis envoyez le fichier aux membres de l'équipe
2. **Importer** : chaque membre l'importe via « Mon Compte → Gestion des données » ; les prompts dont l'ID appartient à un autre sont automatiquement convertis en privé, et les données de chacun restent indépendantes
3. **Protection de la confidentialité** : l'import ne rend rien public ; chaque membre active lui-même l'interrupteur de partage s'il souhaite publier

## Documentation associée

- [Ma Collection](./my-collection) - Favoris et gestion des étiquettes
- [Prompts communautaires](./community) - Partage et votes
- [Gestion du compte](./account) - Connexion, niveaux et gestion des données
