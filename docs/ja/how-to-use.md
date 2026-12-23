---
title: "使い方"
description: "スマホ接続後に ScreenOnAuto のミラーリングを始める方法：2 つのミラーリング項目とその違い、開始の流れを順番に説明します。"
lang: ja
slug: how-to-use
permalink: /docs/ja/how-to-use/
date: 2026-10-15
last_modified_at: 2026-12-23
---

# 使い方

> **ℹ️ メモ**
> **始める前に**、次の点を確認してください。
> - ScreenOnAuto がインストールされ、Android Auto のランチャーに 2 つの項目（<span class="icon-name"><img src="/images/icon_launcher.png" width="20" align="middle" alt=""> **ScreenOnAuto**</span> と <span class="icon-name"><img src="/images/icon_legacy.png" width="20" align="middle" alt=""> **ScreenOnAuto (Legacy)**</span>）が表示されている。
> - スマホでアプリを一度開き、求められた権限を許可している。

## 2 つのミラーリング項目

Android Auto のアプリランチャーには、ミラーリングの項目が **2 つ**（<span class="icon-name"><img src="/images/icon_launcher.png" width="20" align="middle" alt=""> **ScreenOnAuto**</span> と <span class="icon-name"><img src="/images/icon_legacy.png" width="20" align="middle" alt=""> **ScreenOnAuto (Legacy)**</span>）表示されます。どちらも同じスマホの画面をミラーリングしますが、車の画面での*表示のしかた*が異なります。

![ScreenOnAuto の項目が表示された Android Auto のランチャー](/images/how-to-use/aa-launcher.png)

<table class="entry-pair" role="presentation">
<tr>
<td width="50%" valign="top">
<img src="/images/icon_launcher.png" width="32" align="middle" alt=""> <b>ScreenOnAuto</b><br>
<p><img src="/images/how-to-use/nav-fullscreen.png" width="100%" alt="ScreenOnAuto の全画面ミラーリング"></p>
全画面 — 地図のエリアを置き換えて表示
</td>
<td width="50%" valign="top">
<img src="/images/icon_legacy.png" width="32" align="middle" alt=""> <b>ScreenOnAuto (Legacy)</b><br>
<p><img src="/images/how-to-use/legacy-split.png" width="100%" alt="地図と並べて表示された ScreenOnAuto (Legacy)"></p>
<b>十分に大きい車の画面</b>では、分割表示で<b>地図と並べて</b>表示できます。小さい画面では地図がバックグラウンドに回り、ミラーリングだけが表示されます（地図を置き換えるわけでは<b>ありません</b>）
</td>
</tr>
</table>

両方試して、お使いのヘッドユニットで使いやすいほうを選んでください。表示されるミラーリングはどちらも同じで、いつでも切り替えられます。ミラーリング中にもう一方の項目を開くと、権限を再度求められることなくすぐに表示されます。

> **💡 ヒント**
> 以前に <span class="icon-name"><img src="/images/icon_launcher.png" width="20" align="middle" alt=""> **ScreenOnAuto**</span>（全画面の項目）を開いたことがあり、今後 <span class="icon-name"><img src="/images/icon_legacy.png" width="20" align="middle" alt=""> **ScreenOnAuto (Legacy)**</span> を使いたい場合は、先に車の画面で地図アプリ（Google マップなど）を開いてから Legacy のミラーリングを始めてください。地図アプリが車の画面の標準の地図に戻るので、地図関連の機能が全画面ミラーリングに奪われなくなります。

## ミラーリングを開始する

### 「自動開始」をオンにしている場合（おすすめ）

1. スマホのアプリで [**自動開始**](/docs/ja/settings/#auto_start_mirror) をオンにします（最初に一度だけ）。
2. スマホを車に接続し、Android Auto のランチャーで ScreenOnAuto の項目（<img src="/images/icon_launcher.png" width="24" align="middle" alt="ScreenOnAuto のアイコン"> または <img src="/images/icon_legacy.png" width="24" align="middle" alt="ScreenOnAuto (Legacy) のアイコン">）をタップします。
3. スマホに画面キャプチャの許可ダイアログが自動で表示されます。スマホを手に取り、**今すぐ開始** をタップします。

   <img src="/images/how-to-use/capture-dialog.jpg" width="360" alt="スマホに表示された画面キャプチャの許可ダイアログ">

   スマホがスリープ中だった場合は、画面が自動でオンになります。PIN・パターン・指紋でロックしている場合は先にロックを解除すると、ダイアログが表示されます。ADB で権限を事前に付与している場合はダイアログは出ず、すぐにミラーリングが始まります。スマホのロックを解除するまで、車の画面にはロック画面が表示されます。

4. スマホの画面がヘッドユニットに表示されます。

   ![ヘッドユニットにミラーリングされたスマホの画面](/images/how-to-use/mirror-active.png)

> **ℹ️ メモ**
> 許可ダイアログは Android の仕様によるもので、画面が切り替わるたびではなく、ミラーリングを開始するたびに 1 回表示されます。「自動開始」がオフの場合、項目をタップしてもミラーリング画面が開くだけで、自分で開始するまでキャプチャは行われません。

### 手動で開始する

**自動開始** をオフのままにしたい場合：

1. スマホで ScreenOnAuto を開いて **ミラーリングを開始** をタップし、許可ダイアログで **今すぐ開始** をタップします。
2. 車の画面で ScreenOnAuto の項目のどちらかを開きます。ミラーリングはすでに動いているので、すぐに表示されます。

（順番は問いません。先に項目を開いてから **ミラーリングを開始** をタップしてもかまいません。）

### 許可ダイアログを省略する

毎回ダイアログが出るのが面倒な場合は、ADB で一度だけ権限を事前に付与できます。[ADB でミラーリング権限を付与](/docs/ja/grant-mirror-permission-via-adb/) を参照してください。さらに [**バックグラウンドでミラーリングを開始**](/docs/ja/settings/#silent_car_start) をオンにすると、ScreenOnAuto の設定画面もスマホに表示されません。車で項目をタップすると、スマホには何も表示されずにミラーリングが始まります。

Shizuku または root があれば、[**ミラーリング開始時に確認しない**](/docs/ja/settings/#root_skip_consent) をオンにするだけで、パソコンなしで同じことができます。

## ミラーリングを停止する

次のどの方法でも停止できます。

- **車との接続を切る** — ミラーリングは自動で停止します（初期設定の [*切断時に停止*](/docs/ja/settings/#stop_on_disconnect)）。
- スマホに常時表示される通知の **ミラーリング停止** をタップする。
- アプリの **ミラーリングを停止** をタップする。

## 設定ガイド

各設定の役割、オンにすべき場面、制限については [設定ガイド](/docs/ja/settings/) で説明しています。アプリの設定画面を再現した、操作できる画面も付いています。

## トラブルシューティング

### ミラーリングと表示

#### 項目を開いても何も表示されない

ミラーリングがまだ始まっていません。スマホに許可ダイアログが出ていないか確認するか、アプリの **ミラーリングを開始** から開始してください。

#### 映像のまわりに黒い帯が出る

スマホと車の画面の縦横比が異なるためです。ミラーリング画面の [**画面の向きを固定**](/docs/ja/settings/#map_action_force_landscape) ボタン（または設定の [**接続時に画面の向きを固定**](/docs/ja/settings/#force_landscape)）を使ってください。車で使える画面領域にぴったり合わせるには、特権機能の [**スマホの画面を車の画面比に合わせる**](/docs/ja/settings/#root_display_override) をオンにします（Shizuku または root が必要）。[**ミラー幅を調整、ミラー高さを調整**](/docs/ja/settings/#vd_gap) で映像を拡大して黒帯を埋めることもできます（端が少し切れます）。設定ガイド に図で説明しています。

切り抜いたあとに黒い帯が出た場合は、[**ミラーの切り抜き**](/docs/ja/settings/#mirror_crop) で **切り抜き枠を車の画面比に固定** をオンにしてください。Shizuku または root があれば、代わりに **車の画面いっぱいに表示** も使えます。

#### レイアウトが変わると映像が引き伸ばされる・ゆがむ

分割表示で表示エリアが広がったり狭まったりすると起こります。スマホを回転させて画面を縦向きと横向きの間で一度切り替えると元に戻ります（**画面の向きを固定** がオンの場合は、先に画面上のボタンで解除してください）。次の 2 つの設定でも解消できます。

- [**設定 → 詳細設定 → ミラーサイズを固定**](/docs/ja/settings/#nav_fixed_size) をオンにします。ミラーリングはゆがまず、サイズを保ちます（一部が隠れることがあります）。全画面の <span class="icon-name"><img src="/images/icon_launcher.png" width="20" align="middle" alt=""> **ScreenOnAuto**</span> 項目にのみ適用されます。
- [**設定 → 詳細設定 → 独自描画ミラー**](/docs/ja/settings/#self_draw) をオンにします。システムに拡大縮小を任せず、アプリ自身がミラーリングの映像を描画するため、分割表示でも映像がゆがまなくなります。バッテリーの消費が少し増え、次にミラーリングを開始したときから有効になります。[**スマホの画面を車の画面比に合わせる**](/docs/ja/settings/#root_display_override)（特権機能）は同じ問題を別の方法で解消するもので、両方を同時にオンにできます。

#### 昼モードで映像の横に白い帯が出る

**ScreenOnAuto** の項目では、映像で埋まらない部分に Android Auto 自身の背景が見え、昼モードでは明るい色になります。[**独自描画ミラー**](/docs/ja/settings/#self_draw)をオンにすると、次にミラーリングを開始したときから帯が黒になります。

#### 横向きで、特定のアプリだけ横に黒い帯が出る

ほかのアプリが画面いっぱいに表示されるなら、多くの場合、スマホのカメラの切り欠き（ノッチ）が原因です。その領域を使わないアプリでは、Android がそこを黒いままにします。Samsung のスマホでは、**設定 → ディスプレイ**にあるカメラの切り欠きの設定で、そのアプリを全画面表示にしてください。

#### 音が映像より遅れる

[**独自描画ミラー**](/docs/ja/settings/#self_draw)をオンにしてから、[**映像の遅延**](/docs/ja/settings/#video_delay)で映像を遅らせ、音に合わせます。

#### ドラッグが効かない、または画面の中央から始まる

**ScreenOnAuto** の項目では、Android Auto はドラッグの移動量だけをアプリに伝え、開始位置は伝えません。先にその場所をタップし、0.5 秒ほど待ってからドラッグしてください。または、指の位置からスワイプが始まる **ScreenOnAuto (Legacy)** を使ってください。詳しくは[**タッチ転送**](/docs/ja/settings/#accessibility_access)をご覧ください。

#### ミラーリング中に Android Auto の Google マップが黒くなる

Android 15 以降では、アプリが画面をキャプチャしている間（ミラーリングアプリは必ずキャプチャします）、Android は機密性が高いと判断したアプリを隠します。Google マップがその対象になることがあります。そうなると、ミラーリングを止めるまで Android Auto の地図は黒いままで、ほかのミラーリングアプリや地図アプリでも同じことが起こります。解決するには、**設定 → 開発者向けオプション → 画面共有の保護を無効にする** をオンにします。開発者向けオプションが表示されない場合は、設定で **ビルド番号** を検索して 7 回タップしてください。これをオンにすると、画面の共有中にワンタイムコードを含む通知も隠されなくなります。気になる場合はオフのままにしてください。オンにしたら、ミラーリングを止めてからもう一度開始してください。この設定はミラーリングの開始時にだけ反映されます。

#### Android Auto のナビゲーションバーが消えない

車の画面の **Android Auto のナビゲーションバー** は Android Auto 自身が描画しているため、アプリから非表示にすることはできません。

### 特権機能（Shizuku / root）

#### ADB で起動した Shizuku サーバーが、車に接続すると停止する

USB の接続時も取り外し時も ADB が再起動し、Shizuku も停止します。Shizuku を起動し直せば ScreenOnAuto は自動で再接続します。原因と、Shizuku-Next で自動的に再起動させる方法は、設定ガイドの[**特権機能 → 接続**](/docs/ja/settings/#root_status)をご覧ください。

#### 画面をもう一度点灯させるには

[**スマホの画面を消灯する**](/docs/ja/settings/#root_screen_off) をオンにしていると、タッチスクリーンもパネルと一緒に電源が切れるため、スマホをタップしても反応しません。車の画面の [**自動減光**](/docs/ja/settings/#map_action_auto_dim) ボタンをタップしてください。自動減光を切り替えると画面が点灯します（このボタンは初期状態でオフなので、先に [**画面のボタン → 機能ボタン**](/docs/ja/settings/#category_control_buttons) でオンにしてください）。または、スマホの電源ボタンを **2 回** 押します。1 回目の押下でシステムがスリープに入るためです。ミラーリングを停止するか、Android Auto との接続を切っても画面は元に戻ります。
