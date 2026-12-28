---
sidebar_label: Gestion du compte
title: Gestion du compte AI Short | Connexion Google et connexion sans mot de passe
description: Connexion Google en un clic, connexion par e-mail sans mot de passe et accès rapide à vos favoris personnels. Découvrez la progression des niveaux, la gestion des données et les paramètres de sécurité de la page de compte.
---

# Gestion du compte

AiShort s'utilise sans se connecter — mais **une fois connecté**, vous pouvez collectionner vos prompts préférés, créer les vôtres, les partager dans la communauté et les synchroniser entre appareils. Cette section présente la connexion, l'inscription, la page de compte et la gestion des données.

## Méthodes de connexion

Cliquez sur « **Se connecter** » en haut de la page d'accueil pour ouvrir la fenêtre de connexion : deux méthodes vous sont proposées, auxquelles s'ajoute la connexion en un clic avec Google.

### Connexion par mot de passe

Connectez-vous avec votre **nom d'utilisateur ou votre adresse e-mail d'inscription** et votre mot de passe. En cas d'oubli, cliquez sur « Mot de passe oublié » sous le champ.

Changer de méthode de connexion conserve le nom d’utilisateur ou l’adresse e-mail saisis. La réinitialisation du mot de passe nécessite une adresse e-mail valide associée au compte.

### Connexion sans mot de passe

1. Basculez sur « **Par e-mail** » et saisissez votre adresse e-mail d'inscription (le nom d'utilisateur fonctionne aussi)
2. Cliquez sur « **Obtenir le lien de connexion** » — un lien de connexion est envoyé à votre adresse e-mail
3. Ouvrez le lien reçu par e-mail pour vous connecter

Plus besoin de retenir un mot de passe : idéal si vous ne vous connectez pas souvent. Le lien expire, alors cliquez dessus dès réception.

### Connexion avec Google

Cliquez sur le bouton Google en bas de la fenêtre de connexion et autorisez l'accès dans la fenêtre qui s'ouvre. Lors d'une première connexion, un compte est créé automatiquement.

![](/img/docs/account-login.png)

## Créer un compte

1. Dans la fenêtre de connexion, cliquez sur « **S'inscrire maintenant** » pour passer à l'inscription
2. Renseignez le nom d'utilisateur, l'adresse e-mail et le mot de passe, puis cochez les « Conditions d'utilisation » et la « Politique de confidentialité »
3. Cliquez sur « S'inscrire » : une fois l'inscription réussie, vous êtes connecté automatiquement

![](/img/docs/account-register.png)

## Page Mon Compte

Une fois connecté, ouvrez le menu de paramètres en haut → « **Mon Compte** » pour accéder à la page de compte (vous pouvez aussi ouvrir directement `/user`). La page se divise en trois parties :

- **Carte de compte** : avatar (initiale du nom d'utilisateur), nom d'utilisateur, adresse e-mail et type de compte (compte Google / compte e-mail)
- **Carte de niveau** : niveau actuel, progression et indication du niveau suivant
- **Statistiques** : mes prompts, prompts partagés, favoris, étiquettes personnalisées, ainsi qu'un raccourci vers « Ma Collection »

En dessous se trouvent les cartes « Gestion des données » et « Paramètres de sécurité ».

![Page Mon Compte](/img/docs/account-profile.png)

### Modifier le nom d'utilisateur

Cliquez sur l'icône d'édition à côté du nom d'utilisateur, saisissez un nouveau nom puis appuyez sur Entrée ou cliquez sur le bouton d'enregistrement ; appuyez sur Échap pour annuler.

### Mon niveau

Le niveau est calculé automatiquement d'après le **nombre de prompts que vous avez partagés publiquement**, sur 10 niveaux (L0–L9, affichés L00–L09 sur la page) :

| Niveau | Nom                    | Prompts partagés publiquement requis |
| ------ | ---------------------- | ------------------------------------ |
| L0     | Explorateur Novice     | 0                                    |
| L1     | Bronze                 | 1                                    |
| L2     | Argent                 | 3                                    |
| L3     | Or                     | 8                                    |
| L4     | Platine                | 18                                   |
| L5     | Diamant                | 35                                   |
| L6     | Saphir                 | 60                                   |
| L7     | Rubis                  | 100                                  |
| L8     | Émeraude               | 160                                  |
| L9     | Poussière d'Étoiles    | 260                                  |

La carte de niveau affiche le niveau actuel et la progression « Plus que N à partager pour … ». Cliquez dessus pour ouvrir la fenêtre « **Voir tous les niveaux** » et prévisualiser les 10 niveaux, leurs conditions de déblocage et votre progression actuelle.

### Gestion des données

- **Exporter les prompts** — exporte les prompts, favoris, ordres de tri et étiquettes personnalisées dans un fichier JSON (le nombre de prompts et de favoris concernés s'affiche au-dessus du bouton)
- **Importer les prompts** — cliquez sur le bouton pour choisir un fichier JSON, ou faites glisser le fichier directement sur cette ligne ; les données sont fusionnées automatiquement (règles détaillées dans [Prompts personnalisés → Importer des prompts](./user-prompts#importer-des-prompts))
- **Vider le cache** — vide le cache local du navigateur et resynchronise depuis le serveur. Vos favoris et prompts personnalisés ne sont pas perdus ; à utiliser en cas de désynchronisation ou d'affichage anormal

### Paramètres de sécurité

- **Mot de passe → Modifier** — ouvre la fenêtre de changement de mot de passe ; les comptes e-mail doivent d'abord saisir le mot de passe actuel, les comptes Google définissent directement un nouveau mot de passe
- **Mot de passe oublié** — saisissez votre adresse e-mail d'inscription, cliquez sur « Envoyer l'email de réinitialisation » et suivez le lien reçu
- **Se déconnecter** — déconnecte cet appareil et vide le cache de session local


## Ouvrir la page de compte sans être connecté

Si vous accédez directement à `/user` sans être connecté, la page affiche « Connectez-vous pour voir votre compte » avec un bouton de connexion et un lien de retour à l'accueil. En cas d'échec de chargement, « Réessayer » s'affiche : l'erreur n'est jamais maquillée en page vide.

## Documentation associée

- [Bien commencer](./getting-started) - Méthodes d'utilisation de base
- [Ma Collection](./my-collection) - Gestion des favoris
- [Prompts personnalisés](./user-prompts) - Création et gestion
