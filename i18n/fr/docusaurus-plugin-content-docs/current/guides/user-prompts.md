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
   - **Nom** (obligatoire) : donnez un nom à votre prompt
   - **Contenu du prompt** (obligatoire) : le texte du prompt ; les crochets `[...]` sont interprétés comme des variables
   - **Utilisation** (facultatif) : décrivez brièvement ce que fait le prompt, 100 caractères maximum
   - **Notes** (facultatif) : source, versions dans d'autres langues ou précisions complémentaires, 2 000 caractères maximum
3. Appuyez sur le nombre de caractères sous le prompt pour afficher les variables et le nombre estimé de tokens. Un avertissement apparaît automatiquement si le texte est très long.
4. L’option **Publier dans la communauté** est activée par défaut. Désactivez-la pour garder le prompt privé.
5. Selon la visibilité choisie, cliquez sur **Créer et publier** ou **Créer en privé**.

![Fenêtre de création d'un prompt](/img/docs/user-prompts-create.png)

Si vous fermez la fenêtre ou revenez en arrière sans enregistrer, vous pouvez continuer la saisie ou abandonner vos modifications. Le navigateur peut demander confirmation.

> 💡 **Exemple de saisie** — un prompt « Assistant de rapport hebdomadaire » :
> - **Nom** : Assistant de rapport hebdomadaire
> - **Contenu du prompt** : Vous êtes un assistant de rédaction professionnel. Rédigez le rapport hebdomadaire de la semaine à partir du contenu ci-dessous, de manière claire et structurée, en mettant les points clés en avant : [tâches terminées cette semaine]
> - **Utilisation** : transformer un simple relevé en rapport hebdomadaire structuré
> - **Notes** : à utiliser une fois par semaine, le lundi matin

## Modifier un prompt

Dans la vue Ma Collection, cliquez sur le bouton d'édition (crayon) de la carte d'un prompt que vous avez créé pour ouvrir la fenêtre « Modifier le prompt » :

- modifier le nom, le contenu, l'utilisation et les remarques
- Pour rendre le prompt privé, désactivez **Publier dans la communauté**.
- cliquer sur « Enregistrer » pour mettre à jour

Si le prompt est déjà partagé publiquement, les modifications mettent aussi à jour le contenu dans la communauté.

![Interface de modification d'un prompt](/img/docs/user-prompts-edit.png)

Sur mobile, faites défiler les champs sans fermer le clavier. Le bouton de validation reste visible en bas.

![Sur mobile, faites défiler les champs sans fermer le clavier. Le bouton de validation reste visible en bas.](/img/docs/user-prompts-mobile.png)

Sur mobile, le formulaire conserve votre position quand vous changez de champ ou masquez le clavier. Touchez le nombre de caractères pour afficher ou masquer les détails.

Le contenu et la visibilité sont verrouillés pendant l’enregistrement. En cas d’échec, vos choix et votre texte sont conservés. Vous pouvez les modifier et réessayer.

![Enregistrement du prompt](/img/docs/user-prompts-saving.png)

## Supprimer un prompt

Dans la vue Ma Collection, cliquez sur le bouton de suppression (corbeille) de la carte d'un prompt que vous avez créé, puis confirmez. La suppression est irréversible : agissez avec prudence.

## Partager dans la communauté

L’option **Publier dans la communauté** détermine qui peut voir le prompt.

- **Activé (par défaut)** : le prompt apparaît sur la page [Prompts communautaires](./community), où les autres utilisateurs peuvent le voir, voter et le mettre en favori
- **Désactivé** : prompt privé, visible de vous seul ; une icône de cadenas s'affiche à côté du titre de la carte

L'état de partage peut être changé à tout moment. Les prompts publics cumulent les votes positifs reçus et comptent dans votre [niveau](./account#mon-niveau).

## Variables dans un prompt

Dans le contenu du prompt, entourez de crochets les parties que l'utilisateur devra compléter, par exemple `[sujet]`, `[public cible]` :

- la page de détail les transforme en champs « Remplir les variables » : une fois remplis, le contenu final se copie directement
- choisissez des noms de variables courts et explicites, faciles à comprendre pour les utilisateurs

## Exporter une sauvegarde

1. Ouvrez « Mon Compte » → section « Gestion des données »
2. Cliquez sur le bouton « **Exporter** »
3. Un fichier JSON est généré et téléchargé automatiquement

L'export comprend :

- le nom, le contenu, l'utilisation, les remarques et l'état de partage des prompts
- vos favoris (favoris sélectionnés + favoris communautaires)
- l'ordre de tri des favoris et les étiquettes personnalisées (conservés comme champs de sauvegarde)

Il est conseillé d'exporter régulièrement une sauvegarde pour prévenir toute perte de données.

## Importer des prompts

Importez des prompts et des favoris depuis un fichier JSON :

1. Ouvrez « Mon Compte » → section « Gestion des données »
2. Cliquez sur « Importer » pour choisir un fichier, ou glissez directement le fichier JSON sur cette ligne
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
3. Vérifiez le partage avant l’importation. Pour garder les prompts sans ID privés, indiquez `"share": false`.

## Documentation associée

- [Ma Collection](./my-collection) - Favoris et gestion des étiquettes
- [Prompts communautaires](./community) - Partage et votes
- [Gestion du compte](./account) - Connexion, niveaux et gestion des données
