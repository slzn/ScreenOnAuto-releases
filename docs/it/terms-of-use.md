---
title: "Termini di utilizzo"
description: "I termini di utilizzo di ScreenOnAuto: uso gratuito, la tua responsabilità alla guida, le funzioni privilegiate e nessuna garanzia."
lang: it
slug: terms-of-use
permalink: /docs/it/terms-of-use/
date: 2026-11-18
last_modified_at: 2026-11-19
---

# Termini di utilizzo

Questi termini riguardano ScreenOnAuto, un'app Android sviluppata da Chih-En Liu, e il suo sito screenonauto.lzn.idv.tw, compresa la pagina di installazione `/join/`. Installando o usando ScreenOnAuto li accetti. Se non li accetti, non usare l'app.

## Uso dell'app

ScreenOnAuto è gratuita. Non puoi modificare o decompilare l'app e ridistribuire il risultato, né ripubblicare l'app, o qualsiasi cosa presentata come tale, con il nome ScreenOnAuto, anche negli store di app. Condividere i link alle pagine di download ufficiali è benvenuto.

Scarica l'app solo dai canali ufficiali: la [pagina delle release su GitHub](https://github.com/slzn/ScreenOnAuto-releases/releases) e il programma di test di Google Play nella [pagina di installazione](/join/?lang=it). Le copie provenienti da altre fonti potrebbero essere state manomesse.

## Sicurezza alla guida

Sei responsabile di come usi ScreenOnAuto in un veicolo.

- Tieni sempre gli occhi sulla strada. Non usare l'app, né guardare ciò che mostra, mentre guidi.
- Rispetta il codice della strada del luogo in cui guidi. In molti paesi guardare video o usare uno schermo durante la guida è vietato, qualunque sia l'app che li mostra.
- Se guidi per lavoro, per esempio come tassista, autista NCC o di app di trasporto, o fattorino, rispetta anche le regole del tuo datore di lavoro o della piattaforma.
- Imposta il mirroring prima di partire, oppure lascialo usare a un passeggero.

Lo sviluppatore non è responsabile di incidenti, multe o qualsiasi altra conseguenza dell'uso dell'app durante la guida.

## Funzioni che modificano le impostazioni di sistema

Alcune funzioni modificano le impostazioni di sistema del telefono durante il mirroring e le ripristinano al termine:

- con Shizuku o root: dimensioni dello schermo, densità, tema, dimensione del carattere, modalità di navigazione e launcher predefinito (app per la schermata Home);
- Blocca orientamento su Android 16 e versioni successive in modalità tablet: il blocco della rotazione di sistema.

Il ripristino può non riuscire, per esempio se la connessione con Shizuku si interrompe proprio quando scolleghi il cavo. Usi queste funzioni a tuo rischio. Se un'impostazione resta modificata, riportala com'era nell'app Impostazioni del telefono. Dimensioni dello schermo e densità si possono ripristinare anche con `adb shell wm size reset` e `adb shell wm density reset`.

Spegni lo schermo del telefono, anch'essa con Shizuku o root, spegne lo schermo del telefono durante il mirroring. Se lo schermo non si riaccende, premi due volte il tasto di accensione del telefono.

[Non chiedere all'avvio del mirroring](/docs/it/settings/#root_skip_consent), sempre con Shizuku o root, permette all'app di avviare l'acquisizione dello schermo senza la richiesta di Android. Non viene annullata al termine del mirroring: resta finché non disattivi l'opzione o disinstalli l'app.

## Android Auto e Google Play

Questo progetto non è affiliato, approvato o sponsorizzato da Google. Android Auto è un marchio di Google LLC.

L'app dipende dal comportamento di Android Auto, Android e Google Play, che Google può cambiare in qualsiasi momento. Un aggiornamento di uno qualsiasi di essi può far smettere di funzionare alcune o tutte le funzioni, e non sempre è possibile rimediare. Il programma di test di Google Play nella pagina di installazione può cambiare, essere sospeso o terminare in qualsiasi momento.

## Nessuna garanzia

ScreenOnAuto e il suo sito sono forniti "così come sono" e "come disponibili", senza garanzie di alcun tipo, espresse o implicite, comprese le garanzie di commerciabilità, idoneità a uno scopo particolare e non violazione. Non c'è alcuna garanzia che l'app funzioni con il tuo telefono o la tua auto, né che funzioni senza interruzioni o errori.

## Limitazione di responsabilità

Nella misura massima consentita dalla legge, lo sviluppatore non è responsabile di alcun danno diretto, indiretto, incidentale o consequenziale derivante dall'uso, o dall'impossibilità di usare, ScreenOnAuto o il suo sito. Ciò include incidenti, multe, perdita di dati e danni al telefono o all'auto.

## Supporto e donazioni

Il supporto è offerto su [GitHub](https://github.com/slzn/ScreenOnAuto-releases/issues) nei limiti del possibile, senza tempi di risposta garantiti. Le donazioni sono volontarie. Sostengono lo sviluppo e non acquistano funzioni, supporto né alcuna garanzia.

## Privacy

Il trattamento dei dati è descritto nell'[Informativa sulla privacy](/docs/it/privacy-policy/).

## Modifiche

Questi termini possono essere aggiornati. La nuova versione sarà pubblicata in questa pagina e la data di “Ultimo aggiornamento” qui sotto cambierà. Continuare a usare ScreenOnAuto dopo una modifica significa accettare i nuovi termini.

## Contatti

Apri una issue su [GitHub](https://github.com/slzn/ScreenOnAuto-releases/issues) oppure scrivi a screenonauto@gmail.com.
