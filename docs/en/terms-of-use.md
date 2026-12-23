---
title: "Terms of Use"
description: "The terms for using ScreenOnAuto: free to use, your responsibility while driving, the privileged features, and no warranty."
lang: en
slug: terms-of-use
permalink: /docs/en/terms-of-use/
date: 2026-11-18
last_modified_at: 2026-12-23
---

# Terms of Use

These terms cover ScreenOnAuto, an Android app developed by Chih-En Liu, and its website screenonauto.lzn.idv.tw, including the install page at `/join/`. By installing or using ScreenOnAuto you agree to them. If you don't agree, please don't use the app.

## Using the app

ScreenOnAuto is free to use. You may not modify or decompile the app and redistribute the result, or republish the app, or anything presented as it, under the ScreenOnAuto name, including in app stores. Sharing links to the official download pages is welcome.

Get the app only from its official sources: the [GitHub releases page](https://github.com/slzn/ScreenOnAuto-releases/releases) and the Google Play testing program on the [install page](/join/?lang=en). Copies from anywhere else may have been tampered with.

## Safety while driving

You are responsible for how you use ScreenOnAuto in a vehicle.

- Always keep your eyes on the road. Do not operate the app, or watch what it shows, while driving.
- Follow the traffic laws where you drive. In many places, watching video or using a screen while driving is illegal, whatever app is showing it.
- If you drive for work, such as taxi, ride-hailing or delivery driving, also follow your employer's or platform's rules.
- Set up mirroring before you drive, or let a passenger use it.

The developer is not responsible for accidents, fines or any other consequences of using the app while driving.

## Features that change system settings

Some features change your phone's system settings while mirroring and put them back when it ends:

- with Shizuku or root: the screen size, density, theme, font size, navigation mode and default launcher (home app);
- Lock Orientation on Android 16 and later in tablet mode: the system rotation lock.

Putting them back can fail, for example if the connection to Shizuku is lost at the moment you unplug. You use these features at your own risk. If a setting stays changed, set it back in the phone's Settings app. The screen size and density can also be reset with `adb shell wm size reset` and `adb shell wm density reset`.

Turn the Phone Screen Off, also with Shizuku or root, switches the phone's display off while mirroring. If the screen doesn't come back on, press the phone's power button twice.

[Don't ask when mirroring starts](/docs/en/settings/#root_skip_consent), also with Shizuku or root, lets the app start screen capture without Android's dialog. It is not undone when mirroring ends: it stays until you turn the switch off or uninstall the app.

## Android Auto and Google Play

ScreenOnAuto is not affiliated with, endorsed by, or sponsored by Google. Android Auto is a trademark of Google LLC.

The app relies on how Android Auto, Android and Google Play behave, which Google can change at any time. An update to any of them may stop some or all features from working, and a fix is not always possible. The Google Play testing program on the install page may change, pause or end at any time.

## No warranty

ScreenOnAuto and its website are provided "as is" and "as available", without warranty of any kind, express or implied, including warranties of merchantability, fitness for a particular purpose and non-infringement. There is no guarantee that the app will work with your phone or car, or that it will work without interruption or errors.

## Limitation of liability

To the fullest extent permitted by law, the developer is not liable for any direct, indirect, incidental or consequential damages arising from using, or being unable to use, ScreenOnAuto or its website. This includes accidents, fines, lost data, and damage to your phone or car.

## Support and donations

Support is given on [GitHub](https://github.com/slzn/ScreenOnAuto-releases/issues) on a best-effort basis, with no guaranteed response time. Donations are voluntary. They support development and do not buy features, support or any warranty.

## Privacy

How data is handled is described in the [Privacy Policy](/docs/en/privacy-policy/).

## Changes

These terms may be updated. The new version will be published on this page, and the “Last updated” date below will change. Continuing to use ScreenOnAuto after a change means you accept the new terms.

## Contact

Open an issue on [GitHub](https://github.com/slzn/ScreenOnAuto-releases/issues), or email screenonauto@gmail.com.
