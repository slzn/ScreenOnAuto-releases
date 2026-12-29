# <img src="../images/icon_launcher.png" width="36" align="center"> ScreenOnAuto

[English](../README.md) | [繁體中文](README.zh-TW.md) | [Português (Brasil)](README.pt-BR.md) | [Español](README.es.md) | [Français](README.fr.md) | [Italiano](README.it.md) | [Türkçe](README.tr.md) | [العربية](README.ar.md) | [한국어](README.ko.md) | [Русский](README.ru.md) | [Tiếng Việt](README.vi.md) | [Bahasa Indonesia](README.id.md) | [日本語](README.ja.md) | [ไทย](README.th.md)

*🌐 [Offizielle Website](https://screenonauto.lzn.idv.tw/de/)*

> Spiegle den Bildschirm deines Android-Telefons auf das Android-Auto-Display, mit Unterstützung für Medientasten.
>
> **Kostenlos. Keine Funktion erfordert eine zusätzliche Zahlung.**

<p align="center"><a href="https://youtu.be/C4LEWnwwr-Y"><img src="../images/intro-video/de-readme.webp" width="640" alt="Handy-Bildschirm auf Android Auto spiegeln mit ScreenOnAuto"><br>▶ Handy-Bildschirm auf Android Auto spiegeln mit ScreenOnAuto (0:48)</a></p>

> [!IMPORTANT]
> **So installierst du:**
> - **Empfohlen – Google Play**, auf jeder Android-Version: Melde dich für eine halbstündliche Runde an und installiere dann innerhalb von 25 Minuten (die App ist im Play Store **nicht über die Suche zu finden**). Android Auto akzeptiert sie ohne weitere Einrichtung. [Anmelden →](https://screenonauto.lzn.idv.tw/join/?lang=de)
> - **Android 13 und niedriger** – du kannst die APK auch per Sideload mit KingInstaller installieren ([Schritte unten](#alternative--android-13-und-niedriger-sideload-mit-kinginstaller)).
> - **Du hast einen AAWireless-Dongle?** – dann kannst du die APK auch direkt installieren, auf jeder Android-Version ([Schritte unten](#alternative--mit-einem-aawireless-dongle)).

## Funktionen

- **Bildschirmspiegelung** – Überträgt den Telefonbildschirm in Echtzeit auf die Android-Auto-Head-Unit
- **Mediensitzungs-Proxy** – Steuere jede Medien-App des Telefons über die native Medienoberfläche von Android Auto
- **Auto-Dimmen** – Dunkelt den Telefonbildschirm bei inaktiver Spiegelung automatisch ab (Verzögerung 15/30/60/120 s)
- **Nachtdimmen** – Dunkelt die Spiegelung auf dem Autobildschirm nachts ab, passend zum Tag-/Nachtmodus des Autos (oder immer), mit einstellbarer Stärke und optionaler Bildschirmschaltfläche. Einschalten in den erweiterten Einstellungen; bei der Spiegelung „ScreenOnAuto“ wird auch der Telefonbildschirm dunkler, außer die selbstgezeichnete Spiegelung ist aktiv
- **Autostart** – Startet die Spiegelung automatisch, sobald du ScreenOnAuto oder ScreenOnAuto (Legacy) auf dem Autobildschirm öffnest
- **Externe Steuerung** – Spiegelung per Intent starten, stoppen oder umschalten, aus einer Automatisierungs-App, einer Verknüpfung oder per ADB – [Spiegelung aus einer anderen App steuern](https://github.com/slzn/ScreenOnAuto-releases/wiki/Spiegelung-aus-einer-anderen-App-steuern)
- **Ruhezustand verhindern** – Verhindert, dass sich der Telefonbildschirm während der Spiegelung abschaltet
- **Stopp bei Trennung** – Beendet die Spiegelung automatisch, wenn Android Auto getrennt wird
- **App automatisch starten** – Öffnet beim Start der Spiegelung automatisch eine gewählte App auf dem Telefon, wenn Android Auto verbunden ist
- **Nur diese App spiegeln** *(Android 15+)* – Sendet nur die automatisch gestartete App ans Auto statt des ganzen Bildschirms, der Rest des Telefons bleibt privat. Erfordert die Bildschirmaufnahme-Berechtigung, [vorab per ADB erteilt](https://github.com/slzn/ScreenOnAuto-releases/wiki/Spiegelungsberechtigung-per-ADB-erteilen); der Autobildschirm bleibt leer, solange du dich nicht in dieser App befindest
- **Ausrichtung sperren** – Sperrt das Telefon während der Spiegelung im Querformat (in beide Richtungen) oder Hochformat oder passt es an die Form des Autobildschirms an; startet automatisch beim Verbinden, mit Umschalter auf dem Bildschirm
- **App-Verknüpfungen** – Füge dem Android-Auto-Spiegelbildschirm bis zu 4 Schnellstart-Schaltflächen hinzu; lange drücken, um den im Auto angezeigten Text zu ändern
- **Bildschirm-Schaltflächen** – Blende die Schaltflächen des Spiegelbildschirms auf der Seite Bildschirm-Schaltflächen einzeln ein oder aus: Ausrichtung sperren, Auto-Dimmen, Nachtdimmen sowie Zurück / Startbildschirm / Letzte Apps (bis zu 4 gleichzeitig)
- **Position der Schaltflächen** – Richte die Schaltflächen auf dem Legacy-Spiegel links aus, halte sie von der Navigationsleiste des Telefons fern oder lege ihren Abstand zu den Rändern fest (auch für die Verknüpfungsleiste), damit die eigenen Bedienelemente des Autodisplays frei bleiben
- **Spiegelungsanpassung** – Passe Breite/Höhe der Spiegelung in den erweiterten Einstellungen an, falls die Head-Unit die Ränder abschneidet; die dortige **Selbstgezeichnete Spiegelung** verhindert außerdem die Verzerrung in der geteilten Ansicht
- **Spiegelung zuschneiden** – Schneide die Ränder des Telefonbilds ab, etwa die Statusleiste oder den Bereich um ein frei bewegliches Fenster, und vergrößere den Rest; ziehe den Rahmen in der Vorschau oder stelle jede Kante in Pixeln ein; auf Wunsch füllt das Ergebnis den Autobildschirm ohne schwarze Balken. Benötigt die Selbstgezeichnete Spiegelung
- **Spiegelung im Kombiinstrument** – Zeige das Telefon zusätzlich auf dem Display hinter dem Lenkrad, mit eigenem Zuschnitt, in Autos, die Android Auto dort eine Anzeige bereitstellen. Benötigt die Selbstgezeichnete Spiegelung
- **Touch-Weiterleitung** *(experimentell)* – Tippe, scrolle, wische und zoome mit zwei Fingern auf dem Android-Auto-Display, um das Telefon zu steuern

## Privilegierte Funktionen

Optional – erfordert [Shizuku](https://shizuku.rikka.app/) (empfohlen: [Shizuku-Next](https://github.com/rushiranpise/Shizuku-Next)) oder Root. Ohne beides funktioniert alles andere genau wie bisher.

| Funktion | Was sie tut |
|---|---|
| **Telefonbildschirm ausschalten** | Schaltet das Display des Telefons aus, sobald Auto-Dimmen greift, während das Auto die Spiegelung weiter anzeigt – spart Akku und verhindert, dass das Telefon nachts den Innenraum erhellt |
| **Echte Toucheingabe** | Leitet deine tatsächlichen Fingerbewegungen weiter statt synthetisierter Gesten, sodass **langes Drücken, Ziehen und Multitouch** auf der Legacy-Spiegelung funktionieren |
| **Telefonbildschirm an das Auto anpassen** | Passt den Telefonbildschirm während der Spiegelung an das Seitenverhältnis des Autodisplays an, sodass schwarze Balken und die Verzerrung im geteilten Bildschirm an der Quelle verschwinden – der Autobildschirm wird automatisch vermessen |

Außerdem mit Shizuku oder Root:

- **Beim Start der Spiegelung nicht fragen** *(Android 10+)* – Überspringt bei jedem Start die Systemabfrage zur Bildschirmaufnahme, ganz ohne Computer
- **Navigationsschaltflächen des Telefons** – Zurück / Startbildschirm / Letzte Apps ohne aktivierten Bedienungshilfen-Dienst; aktiviere sie unter **Bildschirm-Schaltflächen → Funktionsschaltflächen**
- **Tag-/Nachtmodus des Autos folgen** *(Android 10+)* – Schaltet das Telefon während der Spiegelung zusammen mit Android Auto zwischen hellem und dunklem Design um
- **Schriftgröße während der Spiegelung** – Gibt dem Telefon während der Spiegelung eine andere Schriftgröße
- **Navigationsmodus während der Spiegelung** *(Android 10+)* – Stellt das Telefon während der Spiegelung auf Gestensteuerung oder Bedienung über 2 bzw. 3 Schaltflächen um
- **Startbildschirm während der Spiegelung** – Wechselt das Telefon während der Spiegelung zu einem anderen Launcher, etwa einem, der seine Symbolanordnung behält, wenn **Telefonbildschirm an das Auto anpassen** die Bildschirmform ändert

Design, Schriftgröße, Navigationsmodus und Launcher des Telefons werden nach dem Ende der Spiegelung wiederhergestellt.

Shizuku wird bei jedem Ein- und Ausstecken am Auto beendet – [Shizuku-Next](https://github.com/rushiranpise/Shizuku-Next) kann es von selbst neu starten: siehe [Privilegierte Funktionen → Verbindung](https://screenonauto.lzn.idv.tw/docs/de/settings/#root_status) in der Einstellungsanleitung. Der Bildschirm wacht nicht auf? Siehe [Fehlerbehebung](https://github.com/slzn/ScreenOnAuto-releases/wiki/Verwendung#privilegierte-funktionen-shizuku--root).

## Voraussetzungen

- Android 7.0 (API 24) oder höher
- Android Auto auf dem Telefon installiert
- Ein Fahrzeug mit Android-Auto-Unterstützung
- *(Optional)* [Shizuku](https://shizuku.rikka.app/) (empfohlen: [Shizuku-Next](https://github.com/rushiranpise/Shizuku-Next)) oder Root – für die [Privilegierten Funktionen](#privilegierte-funktionen)

## Installation

### Google Play (empfohlen)

Funktioniert auf jeder Android-Version, und Android Auto akzeptiert die App ohne weitere Einrichtung (Android Auto führt nur Apps aus, die über den Play Store installiert wurden, und Android 14+ blockiert den KingInstaller-Umweg). Es ist der interne Test von Google Play – dieselbe vollständige App wie auf GitHub, nur im Play Store nicht über die Suche zu finden: [**Melde dich auf der Installationsseite an**](https://screenonauto.lzn.idv.tw/join/?lang=de). Alle 30 Minuten startet eine neue Runde, und dein Installationslink erscheint wenige Minuten, nachdem die Anmeldung deiner Runde schließt. Alle Schritte: [**Über das Google-Play-Testprogramm installieren**](https://github.com/slzn/ScreenOnAuto-releases/wiki/Über-das-Google-Play-Testprogramm-installieren).

### Alternative – Android 13 und niedriger: Sideload mit KingInstaller

> **Warum KingInstaller?**  
> Android Auto verlangt, dass Apps über den Google Play Store installiert werden.
> Bei direkter APK-Installation wird dein Browser oder Dateimanager als
> Installationsquelle registriert, was Android Auto ablehnt. KingInstaller
> installiert APKs und meldet dabei den Google Play Store als Installationsquelle.

#### Schritt 1 – KingInstaller installieren

1. Gehe zu [KingInstaller Releases](https://github.com/fcaronte/KingInstaller/releases/latest) und lade die neueste `KingInstaller-*.apk` herunter
2. Erlaube deinem Browser oder Dateimanager, **unbekannte Apps zu installieren** – Android fragt beim ersten Öffnen einer APK danach
3. `KingInstaller-*.apk` öffnen und auf **Installieren** tippen

#### Schritt 2 – ScreenOnAuto über KingInstaller installieren

1. Lade die neueste `ScreenOnAuto-*.apk` von der [aktuellen Version](https://github.com/slzn/ScreenOnAuto-releases/releases/latest) herunter
2. Öffne **KingInstaller**, tippe auf die Schaltfläche zur Dateiauswahl und wähle die heruntergeladene APK
3. Tippe auf **Als King installieren** – KingInstaller installiert sie, als käme sie aus dem Google Play Store

### Alternative – mit einem AAWireless-Dongle

> **Wann das hilft:** Du hast einen AAWireless-Dongle und installierst die APK lieber direkt statt über Google Play – das klappt auch dort, wo Play nicht installieren kann, etwa unter GrapheneOS mit Sandboxed Google Play. Im echten Auto ignoriert Android Auto seine eigene Einstellung **Unbekannte Quellen**; erst der Developer Mode des Dongles bringt sie zur Wirkung – **ohne den Dongle funktioniert dieser Weg also nicht**.

1. Lade die neueste `ScreenOnAuto-*.apk` von der [aktuellen Version](https://github.com/slzn/ScreenOnAuto-releases/releases/latest) herunter und installiere sie – fragt Android nach, erlaube deinem Browser oder Dateimanager, **unbekannte Apps zu installieren**
2. Verbinde das Telefon über den Dongle mit dem Auto. Schalte in der **AAWireless**-App **Passthrough mode** aus und **Developer Mode** ein
3. Öffne in den Android-Auto-Einstellungen auf dem Telefon die **Entwicklereinstellungen**, setze den **Anwendungsmodus** auf **Entwickler** und aktiviere **Unbekannte Quellen**
   - Keine Entwicklereinstellungen zu sehen? Tippe 10-mal auf **Versions- und Berechtigungsinformationen** und öffne dann das ⋮-Menü
4. Starte das Telefon neu

## In Android Auto überprüfen

Das gilt **unabhängig von der Installationsart** – KingInstaller-Sideload, Google Play *oder* der AAWireless-Weg.

Gehe auf dem Telefon zu **Einstellungen → Verbundene Geräte → Android Auto → Launcher anpassen**.
Dort sollten diese **zwei** ScreenOnAuto-Einträge erscheinen:

| Symbol | Name | Funktion |
|---|---|---|
| <img src="../images/icon_launcher.png" width="48"> | **ScreenOnAuto** | Spiegelt den Telefonbildschirm im Vollbild – ersetzt den Kartenbereich |
| <img src="../images/icon_legacy.png" width="48"> | **ScreenOnAuto (Legacy)** | Spiegelt den Telefonbildschirm über den Legacy-Projektionspfad – kann neben der Karte angezeigt werden |

Ältere Android-Auto-Versionen zeigen zusätzlich einen dritten Eintrag, **ScreenOnAuto Mediensteuerung**. Fehlt er, ist das normal – die Mediensteuerung funktioniert trotzdem.
Fehlt einer der **beiden** Einträge oben, installiere neu – per KingInstaller beim Sideload, oder lass die Play-Installation fertig werden – und öffne Android Auto erneut. Prüfe beim AAWireless-Weg, ob Developer Mode und Unbekannte Quellen noch aktiviert sind.

Startklar? Siehe **[Verwendung](https://github.com/slzn/ScreenOnAuto-releases/wiki/Verwendung)** zum Starten der Spiegelung im Auto. Was jede Einstellung bewirkt, erklärt die Seite **[Einstellungen im Überblick](https://screenonauto.lzn.idv.tw/docs/de/settings/)**.

## Berechtigungen

| Berechtigung | Erforderlich für |
|---|---|
| Bildschirmaufnahme (MediaProjection) | Bildschirmspiegelung |
| Benachrichtigungszugriff | Mediensitzungs-Proxy |
| Über anderen Apps anzeigen | Auto-Dimmen, Ausrichtung sperren & Nachtdimmen |
| Systemeinstellungen ändern | Ausrichtung sperren ab Android 16 im Tablet-Modus |
| Bedienungshilfen-Dienst | Touch-Weiterleitung und die Schaltflächen Zurück / Startseite / Letzte Apps (mit den privilegierten Funktionen nicht nötig) |

> **Tipp:** Um den Berechtigungsdialog für die Bildschirmaufnahme nicht bei jedem Start zu sehen, kannst du die Berechtigung einmalig per ADB erteilen – siehe [Spiegelungsberechtigung per ADB erteilen](https://github.com/slzn/ScreenOnAuto-releases/wiki/Spiegelungsberechtigung-per-ADB-erteilen). Damit wird auch **Nur diese App spiegeln** freigeschaltet. Mit Shizuku oder Root erreichst du dasselbe ohne Computer über den Schalter [**Beim Start der Spiegelung nicht fragen**](https://screenonauto.lzn.idv.tw/docs/de/settings/#root_skip_consent).

## Datenschutz

- **ScreenOnAuto hat keine Internetberechtigung** und kann daher nichts von deinem Telefon senden. Der gespiegelte Bildschirm, Berührungen und Medieninfos gehen nur zwischen Telefon und Auto hin und her, über die Android-Auto-Verbindung.
- Keine Werbung, keine Analyse, kein Konto.
- Der Benachrichtigungszugriff dient nur dazu, auszulesen, was gerade läuft (Mediensitzungen) – nicht deine Benachrichtigungen. Der Bedienungshilfen-Dienst sendet nur Berührungen und die Aktionen Zurück / Startseite / Letzte Apps; er liest nicht, was auf dem Bildschirm zu sehen ist.
- Die [Installationsseite](https://screenonauto.lzn.idv.tw/join/?lang=de) verwendet nur die E-Mail-Adresse deines Google-Kontos, um dich auf die Play-Testerliste der jeweiligen Runde zu setzen. Die Liste wird gelöscht, sobald das Installationsfenster der Runde endet.

Alle Details: [Datenschutzerklärung](https://screenonauto.lzn.idv.tw/docs/de/privacy-policy/)

## Bekannte Einschränkungen

- **Der Telefonbildschirm muss während der Spiegelung eingeschaltet bleiben** – die Spiegelung zeigt, was auf dem Telefonbildschirm zu sehen ist. Nutze **Ruhezustand verhindern**, um ihn wach zu halten, und **Auto-Dimmen**, um Akku zu sparen; mit Shizuku oder Root hebt Telefonbildschirm ausschalten dies auf.
- **DRM-geschützte Inhalte können nicht gespiegelt werden** – Apps wie Netflix oder Disney+ zeigen im Spiegel ein schwarzes Bild. Das ist eine Einschränkung der Android-Plattform, die die App nicht umgehen kann.
- **Google Maps in Android Auto kann während der Spiegelung schwarz werden (Android 15+)** – solange eine App den Bildschirm aufnimmt, blendet Android Apps aus, die es für sensibel hält – und Google Maps kann auf dieser Liste landen. Abhilfe: **Entwickleroptionen → Schutzmaßnahmen für Bildschirmfreigabe deaktivieren** einschalten; dann blendet Android während einer Bildschirmfreigabe auch Benachrichtigungen mit Einmalcodes nicht mehr aus. Die Einstellung greift erst beim nächsten Start der Spiegelung; alle Schritte findest du unter [Verwendung](https://github.com/slzn/ScreenOnAuto-releases/wiki/Verwendung#google-maps-in-android-auto-wird-während-der-spiegelung-schwarz).
- Die **Android-Auto-Navigationsleiste** auf dem Fahrzeugbildschirm wird von Android Auto selbst gezeichnet und lässt sich nicht ausblenden.

## Haftungsausschluss

Behalte die Straße immer im Blick – bediene diese App nicht während der Fahrt.

Dieses Projekt ist nicht mit Google verbunden und wird von Google weder unterstützt noch gesponsert. Android Auto ist eine Marke von Google LLC.

ScreenOnAuto wird ohne Gewähr bereitgestellt, und du nutzt es auf eigenes Risiko. Siehe die [Nutzungsbedingungen](https://screenonauto.lzn.idv.tw/docs/de/terms-of-use/).

## Beim Übersetzen helfen

Die Texte der App werden auf [Crowdin](https://crowdin.com/project/screenonauto) übersetzt – klingt eine Übersetzung in deiner Sprache falsch, melde dich dort an und schlage eine bessere Formulierung vor, ganz ohne Git. Pull Requests für [`app-strings/`](../app-strings/) sind ebenfalls willkommen. Siehe [Anleitung zum Übersetzen](../app-strings/README.md).

## Besonderer Dank

- **Jurek Harla** — hat die Symbole von ScreenOnAuto, ScreenOnAuto (Legacy) und Mediensteuerung neu gestaltet, damit sie in die runde Symbolform von Android passen (v1.9.2).

## Unterstützen

Wenn dir die App gefällt, kannst du gerne spenden oder mir einen Bubble Tea ausgeben 🧋

[![Über PayPal spenden](https://img.shields.io/badge/Donate-PayPal-blue?logo=paypal)](https://paypal.me/slzn0124)
[![Spendier mir einen Bubble Tea](https://img.shields.io/badge/Buy%20me%20a%20bubble%20tea-🧋-orange)](https://www.paypal.com/ncp/payment/NSZL98LMSGYWE)
