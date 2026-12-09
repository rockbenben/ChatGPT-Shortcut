---
sidebar_label: Version hors ligne (intranet d'entreprise)
title: Déploiement hors ligne AI Short | Intranet d'entreprise sans serveur externe
description: "La version hors ligne d'AI Short est conçue pour les entreprises et les équipes sans accès à Internet. Aucun serveur back-end, aucun compte, données stockées dans le navigateur : prête à l'emploi."
---

# Version de déploiement hors ligne

> **Public visé** : les administrateurs IT ou responsables techniques en charge du déploiement. Les utilisateurs ordinaires accèdent simplement à l'adresse intranet déployée par l'administrateur : ce document ne leur est pas nécessaire.

**Cas d'usage** : intranets d'entreprise, réseaux administratifs, environnements confidentiels, réseaux universitaires — tous les environnements **sans accès à Internet ou avec un accès restreint**.

Aucun back-end, aucune inscription : toutes les données sont stockées dans le navigateur. Une fois déployée, l'équipe intranet ouvre simplement un navigateur pour l'utiliser.

## Utilisation en équipe

La version hors ligne est un site purement statique. Après déploiement sur un serveur intranet, les membres accèdent à l'adresse intranet avec leur navigateur :

1. **L'administrateur** déploie la version hors ligne sur un serveur intranet (par exemple `http://192.168.1.100:3000`)
2. **Les membres de l'équipe** ouvrent cette adresse dans leur navigateur pour parcourir, rechercher et copier les prompts
3. Les **favoris et prompts personnels de chacun sont stockés dans son propre navigateur**, sans interférence entre utilisateurs
4. Aucun compte à créer, aucun logiciel à installer : ouvrez et utilisez

![Architecture des données de la version hors ligne : un serveur intranet héberge la bibliothèque de prompts partagée en lecture seule ; les favoris, prompts, ordres de tri et étiquettes de chaque utilisateur sont stockés dans le localStorage de son navigateur, indépendamment les uns des autres, sans compte](/img/docs/offline-architecture.svg)

:::tip[Astuce]

La bibliothèque de prompts (prompts sélectionnés) est constituée de données statiques empaquetées au moment du build : tous les utilisateurs voient le même contenu. Les favoris, prompts personnels, ordres de tri et étiquettes de chaque utilisateur sont stockés dans le localStorage de son propre navigateur, de manière indépendante.

:::

## Différences avec la version en ligne

| Fonctionnalité | Version en ligne | Version hors ligne |
| ---- | ------ | ------ |
| Navigation / recherche / filtrage des prompts | ✅ | ✅ |
| Copie de prompt / remplissage des variables | ✅ | ✅ |
| Gestion des favoris | Stockage serveur | Stockage local du navigateur |
| Prompts personnalisés | Stockage serveur | Stockage local du navigateur |
| Ma Collection (tri par glisser-déposer, étiquettes 11 couleurs) | ✅ | ✅ |
| Page Mon Compte (nom local / niveau / gestion des données) | ✅ | ✅ (sans mot de passe ni connexion) |
| Système de niveaux (L00–L09) | ✅ | ✅ |
| Prise en charge multilingue (18 langues) | ✅ | ✅ |
| Import / export des données | ✅ | ✅ (formats compatibles) |
| Page de détail des prompts | ✅ | ✅ (données statiques, sans commentaires) |
| Inscription / connexion utilisateur | ✅ | ❌ (aucun compte requis) |
| Liste des prompts communautaires / vote | ✅ | ❌ (la page de liste indique une disponibilité en ligne uniquement) |
| Commentaires, discussions, réponses IA | ✅ | ❌ |

## Stockage des données

Les données de chaque utilisateur sont stockées dans le localStorage de **son propre navigateur**, indépendamment du serveur :

| Donnée | Clé de stockage | Description |
| ---- | ------ | ---- |
| Liste des favoris | `local_favorites` | Tableau des ID des prompts mis en favori |
| Prompts personnels | `local_user_prompts` | Données des prompts créés par l'utilisateur |
| Ordre d'affichage | `local_myspace_order` | Ordre des cartes dans Ma Collection |
| Étiquettes personnalisées | `local_custom_tags` | Définition des étiquettes et associations |
| Nom local | `local_display_name` | Nom d'utilisateur affiché sur la page Mon Compte |

:::caution[Attention]

- Le stockage local du navigateur est limité à environ 5 Mo, ce qui suffit à un usage courant.
- Effacer les données du navigateur entraîne la perte des données personnelles — pensez à faire une sauvegarde régulière via « Mon Compte → Gestion des données → Exporter les données ».
- Après un changement d'ordinateur ou de navigateur, les données doivent être réimportées.
- **Dans la version hors ligne, « Vider le cache » supprime définitivement toutes les données de ce navigateur** (favoris, prompts, étiquettes, ordres de tri, nom) sans possibilité de récupération. La sémantique diffère de la version en ligne, où « Vider le cache » ne fait que resynchroniser. Exportez une sauvegarde avant l'opération.

:::

## Déploiement

La version hors ligne repose sur la branche `offline`. Une fois le déploiement effectué par l'administrateur, les membres de l'équipe n'ont rien à faire.

### Déploiement Docker (recommandé)

La méthode la plus simple : une seule ligne de commande suffit à faire tourner la version hors ligne sur un serveur intranet :

```bash
# utiliser l'image préconstruite de la version hors ligne
docker run -d -p 3000:3000 --name aishort-offline ghcr.io/rockbenben/chatgpt-shortcut:offline

# ou via Docker Hub
docker run -d -p 3000:3000 --name aishort-offline rockben/chatgpt-shortcut:offline
```

Après le déploiement, les membres de l'équipe accèdent à `http://<IP-du-serveur>:3000` pour l'utiliser.

Avec `docker-compose` :

```yml
services:
  aishort-offline:
    container_name: aishort-offline
    image: ghcr.io/rockbenben/chatgpt-shortcut:offline
    ports:
      - "3000:3000"
    restart: unless-stopped
```

### Build depuis les sources

Pour personnaliser le contenu des prompts ou modifier la configuration :

```bash
# cloner la branche hors ligne
git clone -b offline https://github.com/rockbenben/ChatGPT-Shortcut.git
cd ChatGPT-Shortcut

# installer les dépendances
yarn

# développement local
yarn start

# build d'une seule langue (chinois)
yarn build --locale zh-Hans

# build de toutes les langues
yarn build
```

Le résultat du build se trouve dans le répertoire `build/`, déployable sur n'importe quel serveur de fichiers statiques (Nginx, Apache, Caddy, etc.). La branche hors ligne n'a pas d'étape de récupération de la communauté : le build ne nécessite pas d'accès Internet.

### Exemple de configuration Nginx

```nginx
server {
    listen 3000;
    server_name _;
    root /path/to/build;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

### Déploiement sur plateforme

Pour Vercel, Cloudflare Pages et autres plateformes, choisissez la branche `offline` et suivez les autres étapes de la version en ligne ; voir [Déploiement du projet](../deploy).

## Page Mon Compte

La version hors ligne n'a pas de système de comptes, mais conserve la page « Mon Compte » pour gérer les données locales et les sauvegardes :

- **Données locales** : affiche le nom (modifiable via l'icône d'édition) ; ni mot de passe, ni connexion, ni déconnexion, et l'adresse e-mail est vide
- **Carte de niveau** : le niveau est calculé d'après le nombre de prompts **partagés publiquement** en local, selon les mêmes règles que la version en ligne
- **Gestion des données** : exporter, importer et effacer les données locales

## Import et export des données

### Exporter

Ouvrez « Mon Compte → Gestion des données → Exporter les données » pour exporter vos favoris personnels et vos prompts personnels dans un fichier JSON. Le fichier exporté contient les prompts, les favoris, l'ordre de tri, les étiquettes personnalisées et l'appartenance des étiquettes.

### Importer

L'import accepte les fichiers JSON suivants :

- **Sauvegarde exportée depuis cette machine** : restaure les prompts par ID sur place (y compris le contenu modifié) et rétablit intégralement les favoris, l'ordre de tri, les définitions d'étiquettes et l'appartenance des étiquettes
- **Fichiers d'autres sources** (y compris export de la version en ligne, export d'une ancienne version hors ligne, fichiers partagés par d'autres) :
  - prompts personnels → fusion par titre, sans écraser les contenus existants de même nom
  - favoris sélectionnés (card) → fusionnés dans les favoris locaux
  - favoris communautaires (community) → convertis automatiquement en prompts personnels locaux et conservés privés
  - ordre de tri MySpace → restauré en local
  - étiquettes personnalisées → fusion par ajout (sans écraser les existantes)

### Migrer depuis la version en ligne

1. Exportez les données depuis la page « Mon Compte » de la version en ligne (aishort.top)
2. Importez le fichier JSON dans « Mon Compte → Gestion des données » de la version hors ligne
3. Les favoris communautaires sont automatiquement convertis en prompts locaux, et les favoris sélectionnés sont synchronisés normalement

## Questions fréquentes

### Comment l'équipe utilise-t-elle la version après déploiement ?

Une fois que l'administrateur a déployé sur le serveur intranet, il suffit de communiquer l'adresse d'accès (par exemple `http://192.168.1.100:3000`) aux membres de l'équipe. Chacun l'ouvre dans son navigateur, sans installation ni inscription.

### Les données de chacun s'influencent-elles ?

Non. Les favoris et prompts personnels de chacun sont stockés dans le localStorage de son propre navigateur, de façon totalement indépendante. Le serveur ne contient que la bibliothèque de prompts partagée (en lecture seule).

### Les données peuvent-elles être perdues ?

Les opérations suivantes entraînent une perte de données personnelles :

- effacement des données / du cache du navigateur
- navigation en mode privé / navigation privée
- changement d'ordinateur ou de navigateur
- clic sur « Effacer tout le cache » dans « Mon Compte → Gestion des données » (la version hors ligne supprime directement toutes les données locales)

Il est conseillé de sauvegarder régulièrement les données importantes au format JSON via « Mon Compte → Gestion des données → Exporter les données ».

### Peut-on partager des prompts personnels au sein de l'équipe ?

Oui. Une personne exporte le fichier JSON, les autres membres l'importent via « Mon Compte → Gestion des données → Importer les données » ; la déduplication par titre est automatique, et les prompts importés depuis le fichier d'un autre n'écrasent pas vos entrées de même nom.

### Comment mettre à jour la bibliothèque de prompts ?

La bibliothèque de prompts est constituée de données statiques empaquetées au moment du build. Pour la mettre à jour :

1. L'administrateur récupère le dernier code de la branche `offline`
2. Il reconstruit et redéploie (ou récupère la dernière image Docker)
3. Les membres de l'équipe actualisent leur navigateur pour voir le nouveau contenu (les données personnelles ne sont pas affectées)

### Le format de données de la version hors ligne est-il compatible avec la version en ligne ?

Oui. Les fichiers JSON exportés s'importent dans les deux versions. Les ID de prompts diffèrent (ID serveur pour la version en ligne, ID horodatés pour la version hors ligne) ; l'import déduplique par titre, sans conflit, et les sauvegardes de la version hors ligne sont restaurées à l'identique par ID.
