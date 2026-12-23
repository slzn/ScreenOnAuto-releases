---
title: "Comment utiliser"
description: "Démarrer la duplication ScreenOnAuto une fois le téléphone connecté : les deux entrées de duplication et leurs différences, et le démarrage pas à pas."
lang: fr
slug: how-to-use
permalink: /docs/fr/how-to-use/
date: 2026-07-17
last_modified_at: 2026-12-23
---

# Comment utiliser


> **ℹ️ Remarque**
> **Avant de commencer**, vérifiez que :
> - ScreenOnAuto est installé et que ses deux entrées, <span class="icon-name"><img src="/images/icon_launcher.png" width="20" align="middle" alt=""> **ScreenOnAuto**</span> et <span class="icon-name"><img src="/images/icon_legacy.png" width="20" align="middle" alt=""> **ScreenOnAuto (Legacy)**</span>, apparaissent dans le lanceur d'Android Auto.
> - Vous avez ouvert l'app une fois sur le téléphone et accordé les permissions demandées.

## Les deux entrées de duplication

Le lanceur d'apps d'Android Auto affiche **deux** entrées de duplication : <span class="icon-name"><img src="/images/icon_launcher.png" width="20" align="middle" alt=""> **ScreenOnAuto**</span> et <span class="icon-name"><img src="/images/icon_legacy.png" width="20" align="middle" alt=""> **ScreenOnAuto (Legacy)**</span>. Les deux
dupliquent le même écran de téléphone — elles diffèrent par la *manière* dont la
duplication s'affiche sur l'écran de la voiture :

![Lanceur Android Auto affichant les entrées ScreenOnAuto](/images/how-to-use/aa-launcher.png)

<table class="entry-pair" role="presentation">
<tr>
<td width="50%" valign="top">
<img src="/images/icon_launcher.png" width="32" align="middle" alt=""> <b>ScreenOnAuto</b><br>
<p><img src="/images/how-to-use/nav-fullscreen.png" width="100%" alt="Duplication ScreenOnAuto en plein écran"></p>
Plein écran — occupe la zone de carte
</td>
<td width="50%" valign="top">
<img src="/images/icon_legacy.png" width="32" align="middle" alt=""> <b>ScreenOnAuto (Legacy)</b><br>
<p><img src="/images/how-to-use/legacy-split.png" width="100%" alt="ScreenOnAuto (Legacy) côte à côte avec la carte"></p>
Sur un <b>écran de voiture assez grand</b>, peut s'afficher <b>côte à côte avec la carte</b> en vue partagée ; sur un écran plus petit, la carte passe simplement à l'arrière-plan et seule la duplication est affichée (elle ne <b>remplace pas</b> la carte)
</td>
</tr>
</table>

Essayez les deux et gardez celle qui fonctionne le mieux sur votre unité. Les deux
montrent la même duplication, et vous pouvez passer de l'une à l'autre à tout moment —
une fois la duplication lancée, ouvrir l'autre entrée l'affiche immédiatement sans
redemander de permission.

> **💡 Astuce**
> Si vous avez déjà ouvert <span class="icon-name"><img src="/images/icon_launcher.png" width="20" align="middle" alt=""> **ScreenOnAuto**</span> (l'entrée plein écran) et souhaitez
> maintenant utiliser <span class="icon-name"><img src="/images/icon_legacy.png" width="20" align="middle" alt=""> **ScreenOnAuto (Legacy)**</span>, ouvrez d'abord votre app de carte
> (par ex. Google Maps) sur l'écran de la voiture, puis lancez la duplication Legacy.
> Cela rétablit l'app de carte comme carte par défaut de l'écran de la voiture, pour
> que les fonctions liées à la carte ne restent pas prises par la duplication plein écran.

## Démarrer la duplication

### Avec le démarrage automatique activé (recommandé)

1. Dans l'app sur le téléphone, activez [**Démarrage automatique**](/docs/fr/settings/#auto_start_mirror) (réglage à faire une fois).
2. Connectez le téléphone à la voiture et touchez une entrée ScreenOnAuto
   (<img src="/images/icon_launcher.png" width="24" align="middle" alt="Icône ScreenOnAuto"> ou
   <img src="/images/icon_legacy.png" width="24" align="middle" alt="Icône ScreenOnAuto (Legacy)">) dans le lanceur
   Android Auto.
3. Le téléphone affiche automatiquement la boîte de dialogue de capture d'écran —
   prenez le téléphone et touchez **Commencer** :

   <img src="/images/how-to-use/capture-dialog.jpg" width="360" alt="Boîte de dialogue de capture d'écran sur le téléphone">

   Si le téléphone était en veille, l'écran s'allume tout seul. S'il est verrouillé par un code, un schéma ou une empreinte, déverrouillez-le d'abord ; la boîte de dialogue apparaît ensuite. Si vous avez accordé l'autorisation à l'avance via ADB, il n'y a pas de boîte de dialogue : la duplication démarre directement, et la voiture affiche l'écran de verrouillage jusqu'à ce que vous déverrouilliez le téléphone.

4. L'écran de votre téléphone apparaît sur l'unité :

   ![Écran du téléphone dupliqué sur l'unité](/images/how-to-use/mirror-active.png)

> **ℹ️ Remarque**
> La boîte de dialogue est une exigence d'Android — elle apparaît une fois à chaque
> démarrage de la duplication, pas à chaque changement d'écran. Avec le *démarrage
> automatique* désactivé, toucher l'entrée ouvre seulement l'écran de duplication ;
> rien n'est capturé tant que vous ne lancez pas vous-même.

### Démarrage manuel

Si vous préférez laisser le **démarrage automatique** désactivé :

1. Ouvrez ScreenOnAuto sur le téléphone, touchez **Démarrer la duplication**, puis **Commencer** dans la boîte de dialogue.
2. Sur l'écran de la voiture, ouvrez une des entrées ScreenOnAuto — la duplication est
   déjà en cours et s'affiche immédiatement.

(L'ordre n'a pas d'importance — vous pouvez aussi ouvrir l'entrée d'abord et toucher **Démarrer la duplication** ensuite.)

### Éviter la boîte de dialogue de permission

Fatigué de voir la boîte de dialogue à chaque fois ? Vous pouvez pré-accorder la
permission une fois via ADB — voir [Accorder la permission de duplication via ADB](/docs/fr/grant-mirror-permission-via-adb/). Activez en plus [**Lancer la duplication en arrière-plan**](/docs/fr/settings/#silent_car_start) et l'écran des réglages de ScreenOnAuto ne s'affiche pas non plus sur le téléphone : vous touchez l'entrée dans la voiture, rien n'apparaît sur le téléphone et la duplication démarre.

Avec Shizuku ou root, l'option [**Ne pas demander au démarrage de la duplication**](/docs/fr/settings/#root_skip_consent) fait la même chose sans ordinateur.

## Arrêter la duplication

Au choix :

- **Déconnectez le téléphone de la voiture** — la duplication s'arrête automatiquement
  (réglage par défaut [*Arrêter à la déconnexion*](/docs/fr/settings/#stop_on_disconnect)).
- Touchez **Arrêter la duplication** sur la notification persistante du téléphone.
- Touchez **Arrêter la duplication** dans l'app.

## Guide des réglages

Le rôle de chaque réglage, quand l'activer et ses limites sont expliqués dans le [Guide des réglages](/docs/fr/settings/), à côté d'une reproduction de l'écran des réglages que vous pouvez manipuler.

## Dépannage

### Duplication et affichage

#### L'entrée s'ouvre mais reste vide

La duplication n'a pas encore démarré ; vérifiez la boîte de dialogue de permission sur
le téléphone, ou lancez-la avec **Démarrer la duplication** dans l'app.

#### Bandes noires autour de l'image

Le téléphone et l'écran de la voiture ont des formats différents. Utilisez le bouton
[**Verrouiller l'orientation**](/docs/fr/settings/#map_action_force_landscape) sur l'écran de duplication (ou [**Verrouiller l'orientation à la connexion**](/docs/fr/settings/#force_landscape) dans les réglages). Pour remplir exactement la zone utile de la voiture,
activez [**Adapter l'écran du téléphone à celui de la voiture**](/docs/fr/settings/#root_display_override) dans les Fonctions
privilégiées (Shizuku ou root). [**Ajuster la largeur de la duplication, Ajuster la hauteur de la duplication**](/docs/fr/settings/#vd_gap) peuvent aussi agrandir l'image par-dessus les bandes, au prix d'un peu de bord rogné ; le Guide des réglages l'explique avec des schémas.

Si les bandes sont apparues après avoir rogné l'image, ouvrez [**Rogner la duplication**](/docs/fr/settings/#mirror_crop) et activez **Garder le rognage à la forme de l'écran de la voiture** ou, avec Shizuku ou root, **Remplir l'écran de la voiture**.

#### Image étirée ou déformée après un changement de disposition

Cela se produit quand la zone visible grandit ou rétrécit en vue partagée. Faire pivoter
le téléphone pour que l'écran passe du portrait au paysage rétablit l'image (si **Verrouiller l'orientation** est actif, désactivez-le d'abord avec son bouton à l'écran). Deux réglages
peuvent aussi corriger cela :

- Activez [**Réglages → Avancé → Taille fixe de la duplication**](/docs/fr/settings/#nav_fixed_size). La duplication garde
  alors sa taille au lieu de se déformer (une partie peut être masquée). S'applique uniquement à l'entrée plein écran <span class="icon-name"><img src="/images/icon_launcher.png" width="20" align="middle" alt=""> **ScreenOnAuto**</span>.
- Activez [**Réglages → Avancé → Duplication dessinée par l'application**](/docs/fr/settings/#self_draw).
  L'application dessine alors elle-même l'image de la duplication au lieu de laisser le
  système la redimensionner : elle ne se déforme plus en vue partagée. Cela consomme un peu plus de batterie et prend effet au prochain démarrage
  de la duplication. [**Adapter l'écran du téléphone à celui de la voiture**](/docs/fr/settings/#root_display_override) (Fonctions privilégiées) résout le même problème autrement, et les deux peuvent être activées en même temps.

#### Bandes blanches à côté de l'image en mode jour

Avec l'entrée **ScreenOnAuto**, l'espace que l'image ne remplit pas laisse voir le fond d'Android Auto, clair en mode jour. Activez [**Duplication dessinée par l'application**](/docs/fr/settings/#self_draw) : les bandes seront noires à partir du prochain démarrage de la duplication.

#### Une app affiche une bande noire sur le côté en paysage

Si les autres apps remplissent l'écran, la bande vient en général de la découpe de l'appareil photo du téléphone : Android laisse cette zone noire pour les apps qui n'y dessinent pas. Sur un téléphone Samsung, ouvrez le réglage de la découpe de l'appareil photo dans **Paramètres → Affichage** et passez cette app en plein écran.

#### Le son est en retard sur l'image

Activez [**Duplication dessinée par l'application**](/docs/fr/settings/#self_draw), puis retardez l'image avec [**Délai vidéo**](/docs/fr/settings/#video_delay) jusqu'à ce que les deux coïncident.

#### Faire glisser ne fait rien ou part du milieu de l'écran

Avec l'entrée **ScreenOnAuto**, Android Auto indique à l'app de combien le doigt a bougé, mais pas d'où il est parti. Touchez d'abord l'endroit voulu, attendez environ une demi-seconde, puis faites glisser ; ou utilisez **ScreenOnAuto (Legacy)**, où le balayage part de votre doigt. Détails : [**Transfert tactile**](/docs/fr/settings/#accessibility_access).

#### Google Maps dans Android Auto devient noir pendant la duplication

Sur Android 15 et versions ultérieures, tant qu'une app capture l'écran (ce que toute app de duplication doit faire), Android masque les apps qu'il juge sensibles, et Google Maps peut figurer dans cette liste. La carte d'Android Auto reste alors noire jusqu'à l'arrêt de la duplication, et il en va de même avec d'autres apps de duplication ou de cartographie. Pour corriger cela, activez **Paramètres → Options pour les développeurs → Désactiver les protections lors du partage d'écran**. Si les Options pour les développeurs n'apparaissent pas, recherchez **Numéro de build** dans les Paramètres et touchez-le 7 fois. Android cesse alors aussi de masquer les notifications contenant des codes à usage unique pendant le partage d'écran ; si cela compte pour vous, laissez l'option désactivée. Une fois l'option activée, arrêtez la duplication et relancez-la : le réglage ne s'applique qu'au démarrage de la duplication.

#### La barre de navigation Android Auto reste affichée

La **barre de navigation Android Auto** sur l'écran de la voiture est dessinée par
Android Auto lui-même et ne peut pas être masquée par l'app.

### Fonctions privilégiées (Shizuku / root)

#### Un serveur Shizuku démarré via ADB s'arrête lorsque vous branchez le téléphone à la voiture

Brancher ou débrancher l'USB redémarre ADB, ce qui arrête Shizuku. Relancez Shizuku et ScreenOnAuto se reconnecte tout seul ; la cause, et comment Shizuku-Next le relance pour vous : voir [**Fonctions privilégiées → Connexion**](/docs/fr/settings/#root_status) dans le guide des réglages.

#### Réveiller l'écran après son extinction

Quand [**Éteindre l'écran du téléphone**](/docs/fr/settings/#root_screen_off) est activé, la dalle tactile s'éteint avec l'écran, toucher le téléphone ne fait donc rien. Touchez
le bouton [**Atténuation automatique**](/docs/fr/settings/#map_action_auto_dim) sur l'écran de la voiture — basculer l'atténuation
automatique réveille l'écran (activez d'abord le bouton dans [**Boutons à l'écran →
Boutons de fonction**](/docs/fr/settings/#category_control_buttons) ; il est désactivé par défaut). Ou appuyez **deux fois** sur le
bouton d'alimentation du téléphone, car la première pression est celle qui met le
système en veille. Arrêter la duplication ou déconnecter Android Auto rallume aussi
l'écran.
