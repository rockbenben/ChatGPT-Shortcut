---
sidebar_label: Installer l'extension de navigateur
title: Extension AI Short | Barre latérale ChatGPT/Gemini/Claude · Installation Chrome/Edge/Firefox
description: Appelez les prompts AiShort directement dans la barre latérale du navigateur, à côté des pages de dialogue ChatGPT, Gemini et Claude, sans changer d'onglet pour copier-coller. Installation en un clic sur Chrome, Edge et Firefox.
---

# Installer l'extension de navigateur

L'extension AI Short (ChatGPT Shortcut) embarque en local les 5 000+ prompts et les met à disposition sous trois formes — **barre latérale, fenêtre contextuelle et fenêtre autonome** — à côté des pages de dialogue ChatGPT, Gemini, Claude, DeepSeek, etc., sans avoir à revenir sur aishort.top pour copier-coller. Compatible Chrome, Edge et Firefox ; appuyez sur `Alt + Shift + S` pour l'appeler rapidement.

## Modes d'installation

### 1. Boutiques d'extensions (recommandé, installation en un clic)

- **Chrome** : [Chrome Web Store](https://chromewebstore.google.com/detail/ai-short-ai-prompt-shortc/blcgeoojgdpodnmnhfpohphdhfncblnj)
- **Edge** : [Microsoft Edge Addons](https://microsoftedge.microsoft.com/addons/detail/ai-short-ai-prompt-shor/hnggpalhfjmdhhmgfjpmhlfilnbmjoin)
- **Firefox** : [Firefox Browser ADD-ONS](https://addons.mozilla.org/firefox/addon/aishort/) (aligné sur la version Chrome depuis la v4.4.0, différences décrites dans [Réglages de l'extension Firefox](./firefox-extension-setting))

### 2. Boutique inaccessible ? Installez le paquet local

Téléchargez depuis les canaux suivants, puis installez selon le tutoriel correspondant :

- **GitHub** : [GitHub Release](https://github.com/rockbenben/ChatGPT-Shortcut/releases/latest)
- **Miroir en Chine** : [Alist](https://alist.newzone.top:9003/apps/ChatGPT%20Shortcut%20Extension) ; [Lanzou Cloud (mot de passe : 1qow)](https://wwva.lanzouq.com/b01lsc9vi)

> 📖 Tutoriels d'installation : [fichier CRX](./manual-chrome-extension) · [fichier ZIP](./manual-chrome-extension-zip)

## Une fois installée

Appuyez sur `Alt + Shift + S` pour l'afficher, ou cliquez sur l'icône de la barre d'outils. Pour le mode d'emploi détaillé, voir le [tutoriel d'utilisation](./usage).

## Confidentialité

- l'extension embarque la bibliothèque de prompts ; parcourir, rechercher et copier ne nécessite aucun compte, et aucun contenu n'est injecté dans les sites que vous consultez
- les préférences (langue, thème, mode d'affichage, etc.) sont stockées dans le stockage local de l'extension
- seules les fonctions nécessitant un compte — connexion, communauté, synchronisation des favoris — appellent l'API AiShort ; l'extension ne lit ni ne modifie le contenu des pages que vous consultez (voir les descriptions de permissions de chaque boutique)
- pour le détail du traitement des données, voir la [Politique de confidentialité](../privacy-policy)

## Script utilisateur (Tampermonkey)

En plus de l'extension, nous proposons le [**script utilisateur ChatGPT Shortcut Anywhere**](https://greasyfork.org/scripts/482907-chatgpt-shortcut-anywhere).
Tampermonkey est une extension de navigateur qui permet d'exécuter des scripts personnalisés pour améliorer le fonctionnement des pages web.

Ce script permet d'appeler la barre latérale AiShort sur n'importe quel site. Attention toutefois : la page officielle de ChatGPT restreignant l'injection de scripts, le script y fonctionne via une **fenêtre contextuelle** plutôt qu'une barre latérale.

Une fois la barre latérale AiShort activée, une icône verte apparaît en bas à droite des pages prises en charge : cliquez dessus pour l'activer ou la désactiver. Sont pris en charge par défaut ChatGPT, Gemini, Claude, Doubao, etc.

![](/img/docs/extension-sidebar.webp)
