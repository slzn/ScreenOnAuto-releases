---
title: "Conditions d'utilisation"
description: "Les conditions d'utilisation de ScreenOnAuto : utilisation gratuite, votre responsabilité au volant, les fonctions privilégiées et l'absence de garantie."
lang: fr
slug: terms-of-use
permalink: /docs/fr/terms-of-use/
date: 2026-11-18
last_modified_at: 2026-12-23
---

# Conditions d'utilisation

Ces conditions couvrent ScreenOnAuto, une application Android développée par Chih-En Liu, et son site screenonauto.lzn.idv.tw, y compris la page d'installation `/join/`. En installant ou en utilisant ScreenOnAuto, vous les acceptez. Si vous ne les acceptez pas, n'utilisez pas l'application.

## Utilisation de l'application

ScreenOnAuto est gratuit. Vous ne pouvez pas modifier ou décompiler l'application et redistribuer le résultat, ni republier l'application, ou quoi que ce soit présenté comme elle, sous le nom ScreenOnAuto, y compris sur des boutiques d'applications. Partager des liens vers les pages de téléchargement officielles est bienvenu.

Procurez-vous l'application uniquement par ses canaux officiels : la [page des versions sur GitHub](https://github.com/slzn/ScreenOnAuto-releases/releases) et le programme de test Google Play sur la [page d'installation](/join/?lang=fr). Les copies venant d'ailleurs peuvent avoir été modifiées.

## Sécurité au volant

Vous êtes responsable de la façon dont vous utilisez ScreenOnAuto dans un véhicule.

- Gardez toujours les yeux sur la route. N'utilisez pas l'application, et ne regardez pas ce qu'elle affiche, en conduisant.
- Respectez le code de la route du lieu où vous conduisez. Dans de nombreux pays, regarder une vidéo ou utiliser un écran en conduisant est interdit, quelle que soit l'application qui l'affiche.
- Si vous conduisez dans le cadre de votre travail, par exemple comme chauffeur de taxi, chauffeur VTC ou livreur, respectez aussi les règles de votre employeur ou de la plateforme.
- Configurez la duplication avant de partir, ou laissez un passager s'en charger.

Le développeur n'est pas responsable des accidents, amendes ou autres conséquences de l'utilisation de l'application au volant.

## Fonctions qui modifient les paramètres système

Certaines fonctions modifient les paramètres système du téléphone pendant la duplication et les rétablissent à la fin :

- avec Shizuku ou root : la taille d'écran, la densité, le thème, la taille de police, le mode de navigation et le lanceur par défaut (application d'écran d'accueil) ;
- Verrouiller l'orientation sur Android 16 et versions ultérieures en mode tablette : le verrouillage de rotation du système.

Le rétablissement peut échouer, par exemple si la connexion à Shizuku est perdue au moment où vous débranchez le câble. Vous utilisez ces fonctions à vos propres risques. Si un paramètre reste modifié, rétablissez-le dans l'application Paramètres du téléphone. La taille d'écran et la densité peuvent aussi être réinitialisées avec `adb shell wm size reset` et `adb shell wm density reset`.

Éteindre l'écran du téléphone, également avec Shizuku ou root, éteint l'écran du téléphone pendant la duplication. Si l'écran ne se rallume pas, appuyez deux fois sur le bouton marche/arrêt du téléphone.

[Ne pas demander au démarrage de la duplication](/docs/fr/settings/#root_skip_consent), également avec Shizuku ou root, permet à l'application de démarrer la capture d'écran sans la demande d'Android. Ce n'est pas annulé à la fin de la duplication : cela reste en place jusqu'à ce que vous désactiviez l'option ou désinstalliez l'application.

## Android Auto et Google Play

Ce projet n'est ni affilié à, ni approuvé, ni sponsorisé par Google. Android Auto est une marque de Google LLC.

L'application dépend du fonctionnement d'Android Auto, d'Android et de Google Play, que Google peut modifier à tout moment. Une mise à jour de l'un d'eux peut empêcher tout ou partie des fonctions de marcher, et une correction n'est pas toujours possible. Le programme de test Google Play de la page d'installation peut changer, être suspendu ou prendre fin à tout moment.

## Absence de garantie

ScreenOnAuto et son site sont fournis « tels quels » et « selon disponibilité », sans garantie d'aucune sorte, expresse ou implicite, y compris les garanties de qualité marchande, d'adéquation à un usage particulier et d'absence de contrefaçon. Rien ne garantit que l'application fonctionne avec votre téléphone ou votre voiture, ni qu'elle fonctionne sans interruption ni erreur.

## Limitation de responsabilité

Dans toute la mesure permise par la loi, le développeur n'est responsable d'aucun dommage direct, indirect, accessoire ou consécutif résultant de l'utilisation, ou de l'impossibilité d'utiliser, ScreenOnAuto ou son site. Cela inclut les accidents, les amendes, la perte de données et les dommages à votre téléphone ou à votre voiture.

## Assistance et dons

L'assistance est assurée sur [GitHub](https://github.com/slzn/ScreenOnAuto-releases/issues) dans la mesure du possible, sans délai de réponse garanti. Les dons sont volontaires. Ils soutiennent le développement et n'achètent ni fonctions, ni assistance, ni garantie.

## Confidentialité

Le traitement des données est décrit dans la [Politique de confidentialité](/docs/fr/privacy-policy/).

## Modifications

Ces conditions peuvent être mises à jour. La nouvelle version sera publiée sur cette page et la date « Dernière mise à jour » ci-dessous changera. Continuer à utiliser ScreenOnAuto après une modification vaut acceptation des nouvelles conditions.

## Contact

Ouvrez une issue sur [GitHub](https://github.com/slzn/ScreenOnAuto-releases/issues) ou écrivez à screenonauto@gmail.com.
