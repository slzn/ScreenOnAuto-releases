# <img src="images/icon_launcher.png" width="36" align="center"> ScreenOnAuto

[繁體中文](.github/README.zh-TW.md) | [Português (Brasil)](.github/README.pt-BR.md) | [Español](.github/README.es.md) | [Deutsch](.github/README.de.md) | [Français](.github/README.fr.md) | [Italiano](.github/README.it.md) | [Türkçe](.github/README.tr.md) | [العربية](.github/README.ar.md) | [한국어](.github/README.ko.md) | [Русский](.github/README.ru.md) | [Tiếng Việt](.github/README.vi.md) | [Bahasa Indonesia](.github/README.id.md) | [日本語](.github/README.ja.md) | [ไทย](.github/README.th.md)

*🌐 [Official website](https://screenonauto.lzn.idv.tw/)*

> Mirror your Android phone screen to Android Auto display, with support for media button controls.
>
> **Free to use. No features require additional payment.**

<p align="center"><a href="https://youtu.be/C4LEWnwwr-Y"><img src="images/intro-video/en-readme.webp" width="640" alt="Mirror Your Phone to Android Auto with ScreenOnAuto"><br>▶ Mirror Your Phone to Android Auto with ScreenOnAuto (0:48)</a></p>

> [!IMPORTANT]
> **How to install:**
> - **Recommended — Google Play**, on any Android version: sign up for a half-hourly round, then install within 25 minutes (the app is **not searchable** on the Play Store). Android Auto accepts it with no extra setup. [Sign up →](https://screenonauto.lzn.idv.tw/join/)
> - **Android 13 and below** — you can also sideload the APK with KingInstaller ([steps below](#alternative--android-13-and-below-sideload-with-kinginstaller)).
> - **Have an AAWireless dongle?** — you can also install the APK directly, on any Android version ([steps below](#alternative--with-an-aawireless-dongle)).

## Features

- **Screen Mirroring** — Capture and mirror your phone screen to the Android Auto head unit in real time
- **Media Session Proxy** — Control any phone media app from Android Auto's native media UI
- **Auto Dim** — Automatically dim phone screen brightness during idle mirroring (15/30/60/120 s delay)
- **Night Dim** — Darken the mirror on the car screen at night, following the car's day/night mode (or always), with adjustable strength and an optional on-screen toggle. Turn it on in Advanced settings; on the "ScreenOnAuto" mirror the phone screen darkens too, unless the Self-drawn mirror is on
- **Auto Start** — Begin mirroring automatically when you open ScreenOnAuto or ScreenOnAuto (Legacy) on the car screen
- **External Control** — Start, stop or toggle mirroring with an intent, from an automation app, a home-screen shortcut or ADB — see [Control Mirroring from Another App](https://github.com/slzn/ScreenOnAuto-releases/wiki/Control-Mirroring-from-Another-App)
- **Prevent Sleep** — Prevent the phone screen from sleeping during mirroring
- **Stop on Disconnect** — Automatically stop mirroring when Android Auto disconnects
- **Auto Launch App** — Automatically launch a chosen app on the phone when mirroring starts and Android Auto is connected
- **Mirror Only This App** *(Android 15+)* — Send just the auto-launch app to the car instead of the whole screen, leaving the rest of the phone private. Needs the Screen Capture permission [pre-granted via ADB](https://github.com/slzn/ScreenOnAuto-releases/wiki/Grant-Mirror-Permission-via-ADB); the car screen blanks while you are away from that app
- **Lock Orientation** — Lock the phone in landscape (either way round) or portrait while mirroring, or match the car screen's shape; auto-starts on connect, with an on-screen toggle
- **Launch Shortcuts** — Add up to 4 app quick-launch buttons to the Android Auto mirror screen; long-press one to rename it on the car
- **On-screen Buttons** — Show or hide the mirror-screen buttons individually on the On-screen buttons page: Lock Orientation, Auto Dim, Night Dim, and phone Back / Home / Recent apps (up to 4 at once)
- **Button Placement** — On the Legacy mirror, left-align the buttons, keep them clear of the phone's navigation bar, or set their gaps from the edges (shortcut bar too) to clear the head unit's own controls
- **Mirror Adjustment** — Trim the mirror width/height in Advanced settings for head units that crop the edges; the **Self-drawn mirror** there also prevents split-view distortion
- **Crop the Mirror** — Cut off the edges of the phone's picture, such as the status bar or the space around a freeform window, and enlarge the rest; drag the frame on a preview or set each edge in pixels; the result can also fill the car screen with no black bars. Needs the Self-drawn mirror
- **Instrument Cluster Mirror** — Show the phone on the display behind the steering wheel as well, with its own crop, in cars that offer Android Auto a cluster display. Needs the Self-drawn mirror
- **Touch Forwarding** *(Experimental)* — Tap, scroll, fling and pinch-to-zoom on the Android Auto display to control your phone

## Privileged Features

Optional — needs [Shizuku](https://shizuku.rikka.app/) (recommended: [Shizuku-Next](https://github.com/rushiranpise/Shizuku-Next)) or root. Without either, everything else works exactly the same.

| Feature | What it does |
|---|---|
| **Turn the Phone Screen Off** | Switches the phone's panel off when Auto Dim kicks in, while the car keeps showing the mirror — saves battery and stops the phone lighting up the cabin at night |
| **Real Touch Injection** | Forwards your actual finger movements instead of synthesised gestures, so **long-press, drag and multi-finger** work on the Legacy mirror |
| **Match the Phone Screen to the Car** | Reshapes the phone's display to the head unit's aspect ratio while mirroring, so the black bars and the split-view distortion are gone at the source — the car screen is measured automatically |

Also with Shizuku or root:

- **Don't Ask When Mirroring Starts** *(Android 10+)* — Skip the system's screen capture dialog each time, with no computer needed
- **Phone Navigation Buttons** — Back / Home / Recent apps with no Accessibility Service enabled; turn them on in **On-screen buttons → Control buttons**
- **Follow the Car's Day/Night Mode** *(Android 10+)* — Switch the phone between light and dark theme with Android Auto while mirroring
- **Font Size While Mirroring** — Give the phone a different font size while mirroring
- **Navigation Mode While Mirroring** *(Android 10+)* — Switch the phone to gesture, 2-button or 3-button navigation while mirroring
- **Home Screen While Mirroring** — Switch the phone to another launcher while mirroring, for example one that keeps its icon layout when **Match the Phone Screen to the Car** changes the screen shape

The phone's own theme, font size, navigation mode and launcher come back when mirroring stops.

Shizuku stops each time you plug the phone into the car or unplug it — [Shizuku-Next](https://github.com/rushiranpise/Shizuku-Next) can start it again by itself: see [Privileged Features → Connection](https://screenonauto.lzn.idv.tw/docs/en/settings/#root_status) in the settings guide. Screen won't wake up? See [Troubleshooting](https://github.com/slzn/ScreenOnAuto-releases/wiki/How-to-Use#privileged-features-shizuku--root).

## Requirements

- Android 7.0 (API 24) or higher
- Android Auto installed on phone
- A vehicle supporting Android Auto
- *(Optional)* [Shizuku](https://shizuku.rikka.app/) (recommended: [Shizuku-Next](https://github.com/rushiranpise/Shizuku-Next)) or root — for the [Privileged Features](#privileged-features)

## Installation

### Google Play (recommended)

Works on every Android version, and Android Auto accepts it with no extra setup (Android Auto only runs apps installed from the Play Store, and Android 14+ blocks the KingInstaller workaround). It's Google Play's internal testing — the same full app as on GitHub, but it isn't searchable on the Play Store: [**sign up on the install page**](https://screenonauto.lzn.idv.tw/join/). A new round opens every 30 minutes, and your install link appears a few minutes after your round's sign-ups close. Full steps: [**Install via the Google Play Testing Program**](https://github.com/slzn/ScreenOnAuto-releases/wiki/Install-via-the-Google-Play-Testing-Program).

### Alternative — Android 13 and below: sideload with KingInstaller

> **Why KingInstaller?**  
> Android Auto requires apps to be installed via Google Play Store.
> Installing the APK directly sets the installer to your browser or file manager,
> which Android Auto will reject. KingInstaller installs APKs while reporting
> Google Play Store as the installer source.

#### Step 1 — Install KingInstaller

1. Go to [KingInstaller Releases](https://github.com/fcaronte/KingInstaller/releases/latest) and download the latest `KingInstaller-*.apk`
2. Allow your browser or file manager to **install unknown apps** — Android asks the first time you open an APK
3. Open `KingInstaller-*.apk` and tap **Install**

#### Step 2 — Install ScreenOnAuto via KingInstaller

1. Download the latest `ScreenOnAuto-*.apk` from the [latest release](https://github.com/slzn/ScreenOnAuto-releases/releases/latest)
2. Open **KingInstaller**, tap the button to select a file, and choose the downloaded APK
3. Tap **Install as king** — KingInstaller will install it as if it came from Google Play Store

### Alternative — with an AAWireless dongle

> **When to use this:** you have an AAWireless dongle and would rather install the APK directly than go through Google Play — this also works where Play can't install, such as GrapheneOS with sandboxed Google Play. In a real car, Android Auto ignores its own **Unknown sources** setting; the dongle's Developer Mode is what makes that setting take effect, so **this route doesn't work without the dongle**.

1. Download the latest `ScreenOnAuto-*.apk` from the [latest release](https://github.com/slzn/ScreenOnAuto-releases/releases/latest) and install it — allow your browser or file manager to **install unknown apps** if Android asks
2. Connect the phone to the car through the dongle. In the **AAWireless** app, turn **Passthrough mode** off and **Developer Mode** on
3. In the Android Auto settings on the phone, open **Developer settings**, set **Application mode** to **Developer**, and turn on **Unknown sources**
   - Don't see Developer settings? Tap **Version and permission info** 10 times, then open the ⋮ menu
4. Reboot the phone

## Verify in Android Auto

This works **however you installed** — KingInstaller sideload, Google Play, *or* the AAWireless route.

On your phone, go to **Settings → Connected devices → Android Auto → Customize Launcher**.
You should see these **two** ScreenOnAuto entries:

| Icon | Name | Function |
|---|---|---|
| <img src="images/icon_launcher.png" width="48"> | **ScreenOnAuto** | Mirrors the phone screen full-screen — replaces the map area for a full-screen view |
| <img src="images/icon_legacy.png" width="48"> | **ScreenOnAuto (Legacy)** | Mirrors the phone screen using the Legacy projection path — can be displayed side-by-side with the map |

Older Android Auto also lists a third entry, **ScreenOnAuto Media Controller**. If you don't see it, that's normal — media control works either way.
If either of the **two** entries above is missing, reinstall — through KingInstaller for a sideload, or let the Play install finish — then reopen Android Auto. On the AAWireless route, check that Developer Mode and Unknown sources are still on.

Ready to go? See **[How to Use](https://github.com/slzn/ScreenOnAuto-releases/wiki/How-to-Use)** for starting the mirror in the car. Every setting is explained in the **[Settings Guide](https://screenonauto.lzn.idv.tw/docs/en/settings/)**.

## Permissions

| Permission | Required For |
|---|---|
| Screen Capture (MediaProjection) | Screen Mirroring |
| Notification Listener | Media Session Proxy |
| Display Over Other Apps | Auto Dim, Lock Orientation & Night Dim |
| Modify System Settings | Lock Orientation on Android 16 and later in tablet mode |
| Accessibility Service | Touch Forwarding & the Back / Home / Recent apps buttons (not needed with the privileged features) |

> **Tip:** To avoid the Screen Capture permission dialog on every launch, you can pre-grant it via ADB — see [Grant Mirror Permission via ADB](https://github.com/slzn/ScreenOnAuto-releases/wiki/Grant-Mirror-Permission-via-ADB). This is also what unlocks **Mirror only this app**. With Shizuku or root, the [**Don't ask when mirroring starts**](https://screenonauto.lzn.idv.tw/docs/en/settings/#root_skip_consent) switch does the same without a computer.

## Privacy

- **ScreenOnAuto has no internet permission**, so it cannot send anything off your phone. The mirrored screen, touches and media info travel only between your phone and the car, over the Android Auto connection.
- No ads, no analytics, no account.
- The Notification Listener is used only to read what's playing (media sessions), not your notifications. The Accessibility Service only sends taps and the Back / Home / Recent apps actions; it does not read what's on the screen.
- The [install page](https://screenonauto.lzn.idv.tw/join/) uses only your Google account's email address, to add you to that round's Play tester list. The list is deleted when the round's install window ends.

Full details: [Privacy Policy](https://screenonauto.lzn.idv.tw/docs/en/privacy-policy/)

## Known Limitations

- **The phone screen must stay on while mirroring** — the mirror shows what's on the phone screen. Use **Prevent Sleep** to keep it awake and **Auto Dim** to save battery; with Shizuku or root, Turn the Phone Screen Off lifts this.
- **DRM-protected content cannot be mirrored** — apps such as Netflix or Disney+ show a black screen on the mirror. This is an Android platform restriction that the app cannot work around.
- **Android Auto's Google Maps can turn black while mirroring (Android 15+)** — while any app is capturing the screen, Android hides apps it considers sensitive, and it can put Google Maps on that list. Turn on **Developer options → Disable screen share protections** to fix it; this also stops Android hiding notifications with one-time codes while you share your screen. It takes effect the next time mirroring starts; see [How to Use](https://github.com/slzn/ScreenOnAuto-releases/wiki/How-to-Use#android-autos-google-maps-turns-black-while-mirroring) for the full steps.
- The **Android Auto navigation bar** on the car screen is drawn by Android Auto itself and cannot be hidden.

## Disclaimer

Always keep your eyes on the road — do not operate this app while driving.

This project is not affiliated with, endorsed by, or sponsored by Google. Android Auto is a trademark of Google LLC.

ScreenOnAuto is provided as is, without warranty, and you use it at your own risk. See the [Terms of Use](https://screenonauto.lzn.idv.tw/docs/en/terms-of-use/).

## Help Translate

The app's text is translated on [Crowdin](https://crowdin.com/project/screenonauto) — if a translation reads wrong in your language, sign in there and suggest a better wording; no Git needed. Pull requests against [`app-strings/`](app-strings/) are welcome too. See [how to translate](app-strings/README.md).

## Special Thanks

- **Jurek Harla** — redesigned the ScreenOnAuto, ScreenOnAuto (Legacy) and Media Controller icons so they fit Android's round icon shape (v1.9.2).

## Sponsor

If you find this app useful, feel free to donate or buy me a bubble tea 🧋

[![Donate via PayPal](https://img.shields.io/badge/Donate-PayPal-blue?logo=paypal)](https://paypal.me/slzn0124)
[![Buy me a bubble tea](https://img.shields.io/badge/Buy%20me%20a%20bubble%20tea-🧋-orange)](https://www.paypal.com/ncp/payment/NSZL98LMSGYWE)
