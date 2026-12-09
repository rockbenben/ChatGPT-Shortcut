---
sidebar_label: Activer la synchronisation des mises à jour
title: Synchronisation AI Short | Suivre automatiquement le dépôt amont depuis un fork
description: Faites suivre les mises à jour amont à votre fork d'AI Short — résolvez le problème de Vercel qui ne signale pas les mises à jour, avec Sync fork de GitHub ou une fusion manuelle.
---

# Activer la synchronisation des mises à jour

Lors d'un déploiement Vercel en un clic, Vercel **crée par défaut un nouveau dépôt** au lieu d'un fork : il ne perçoit donc pas les mises à jour de l'amont et le projet reste bloqué sur une ancienne version. La solution consiste à forker d'abord, puis à importer le fork dans Vercel :

1. Sur la page GitHub du projet, cliquez sur le bouton **Fork** en haut à droite
2. Ouvrez la [page de nouveau projet Vercel](https://vercel.com/new), sélectionnez le dépôt que vous venez de forker dans Import Git Repository et déployez
3. À chaque synchronisation de l'amont, Vercel reconstruit automatiquement

## Synchroniser le code amont

### Méthode 1 : synchronisation depuis la page GitHub (recommandée)

1. Ouvrez la page de votre dépôt forké
2. Au-dessus des branches, cliquez sur **Sync fork**
3. Cliquez sur **Update branch**

Après la synchronisation, Vercel déclenche automatiquement un déploiement. C'est une fonctionnalité native de GitHub : aucune configuration Actions supplémentaire n'est nécessaire.

### Méthode 2 : fusion manuelle en local

```bash
# ajouter le dépôt amont (une seule fois)
git remote add upstream https://github.com/rockbenben/ChatGPT-Shortcut.git

# récupérer les mises à jour de l'amont
git fetch upstream

# fusionner dans votre branche (main ou speedup/data-retrieval selon la branche de déploiement)
git checkout main
git merge upstream/main

# repousser vers votre fork
git push origin main
```

Vous pouvez aussi consulter la [documentation GitHub sur la synchronisation des forks](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/working-with-forks/syncing-a-fork).

## Points d'attention

- **Choix de la branche** : `main` est la base open source (sans publicité ni statistiques), `speedup/data-retrieval` la branche de déploiement en ligne, et la version hors ligne utilise `offline`. Synchronisez la branche correspondant à votre mode de déploiement.
- **Concentrez vos personnalisations** : après modification du titre du site, des prompts ou de la configuration, la synchronisation amont peut générer des conflits. Placez vos modifications personnelles dans un commit distinct et conservez vos changements en cas de conflit.
- **Ne synchronisez pas `gh-pages`** : c'est la branche des artefacts de déploiement, mise à jour automatiquement par Actions.
- Ajoutez une Star / un Watch au projet pour être informé des nouvelles fonctionnalités.
