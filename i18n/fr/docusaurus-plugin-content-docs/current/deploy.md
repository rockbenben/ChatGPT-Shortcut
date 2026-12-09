---
sidebar_label: Déploiement du projet
title: Guide de déploiement AI Short | Configuration Vercel/Docker en un clic
description: Déployez rapidement le projet de prompts AI Short ! Vercel, Cloudflare, Docker et bien d'autres, avec configuration personnalisée et mise à jour automatique.
---

# Déploiement du projet

> **Public visé** : les développeurs qui souhaitent auto-héberger ou personnaliser AiShort. Les utilisateurs ordinaires peuvent simplement utiliser [aishort.top](https://www.aishort.top) : ce document ne leur est pas nécessaire.

## Choisir une forme de déploiement

Commencez par choisir une forme de déploiement selon vos besoins :

| Forme                                | Back-end                            | Description                                                                                                                                                                                                    |
| ------------------------------------ | ----------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Déploiement standard** (par défaut) | Réutilise le back-end partagé officiel | Après un fork, personnalisez le nom du site, la description, les prompts, etc. (voir [Configuration et personnalisation](./deploy/configuration)) ; connexion, favoris, communauté et synchronisation prêts à l'emploi |
| **Version de déploiement hors ligne** | Aucun back-end, données dans le navigateur | Intranets d'entreprise, réseaux administratifs et autres environnements sans accès Internet, sans compte                                                                                                        |
| **Auto-hébergement complet avec back-end** | Back-end indépendant dédié          | Pour disposer d'une base de comptes propre, de données maîtrisées et d'une communauté privée                                                                                                                    |

Les deux premières formes suivent ce document. Pour la troisième, le service back-end n'étant pas open source, [contactez le développeur par e-mail](mailto:qingwhat@gmail.com) en précisant brièvement votre cas d'usage et votre volume : vous obtiendrez une solution de déploiement et de l'aide.

## Documentation de déploiement

Le parcours de déploiement est découpé en plusieurs pages, à consulter selon vos besoins :

- **[Déploiement standard](./deploy/standard)** —— Réutilise le back-end partagé officiel ; quatre modes possibles : build local, Vercel, Cloudflare Pages et Docker.
- **[Version de déploiement hors ligne](./deploy/offline)** —— Solution hors ligne pour les intranets d'entreprise, les réseaux administratifs et autres environnements sans accès Internet, sans back-end ni compte.
- **[Configuration et personnalisation](./deploy/configuration)** —— Modifier le titre et la description du site, les prompts, et connecter un back-end personnalisé.
- **[Activer la synchronisation des mises à jour](./deploy/sync-updates)** —— Faire suivre automatiquement le dépôt amont au fork pour ne pas prendre de retard.
