---
title: "如何使用"
description: "手機連上車機後如何啟動 ScreenOnAuto 鏡像：兩個鏡像入口與差異，以及逐步啟動流程。"
lang: zh-TW
slug: how-to-use
permalink: /docs/zh-TW/how-to-use/
date: 2026-07-16
last_modified_at: 2026-12-23
---

# 如何使用


> **ℹ️ 說明**
> **開始前請先確認：**
> - 已安裝 ScreenOnAuto，且 Android Auto 啟動器中看得到 ScreenOnAuto 的兩個項目：<span class="icon-name"><img src="/images/icon_launcher.png" width="20" align="middle" alt=""> **ScreenOnAuto**</span> 和 <span class="icon-name"><img src="/images/icon_legacy.png" width="20" align="middle" alt=""> **ScreenOnAuto (Legacy)**</span>。
> - 已在手機上開啟過 app 並授予所需權限。

## 兩個鏡像入口

Android Auto 的 app 啟動器中有**兩個**鏡像入口：<span class="icon-name"><img src="/images/icon_launcher.png" width="20" align="middle" alt=""> **ScreenOnAuto**</span> 和 <span class="icon-name"><img src="/images/icon_legacy.png" width="20" align="middle" alt=""> **ScreenOnAuto (Legacy)**</span>。兩者鏡像的都是同一個手機畫面——差別在於鏡像**如何顯示**在車機上：

![Android Auto 啟動器中的 ScreenOnAuto 項目](/images/how-to-use/aa-launcher.png)

<table class="entry-pair" role="presentation">
<tr>
<td width="50%" valign="top">
<img src="/images/icon_launcher.png" width="32" align="middle" alt=""> <b>ScreenOnAuto</b><br>
<p><img src="/images/how-to-use/nav-fullscreen.png" width="100%" alt="ScreenOnAuto 全螢幕鏡像"></p>
全螢幕——佔用地圖區域
</td>
<td width="50%" valign="top">
<img src="/images/icon_legacy.png" width="32" align="middle" alt=""> <b>ScreenOnAuto (Legacy)</b><br>
<p><img src="/images/how-to-use/legacy-split.png" width="100%" alt="ScreenOnAuto (Legacy) 與地圖並排顯示"></p>
車機螢幕<b>夠大</b>時，分割檢視可<b>與地圖並排</b>；螢幕較小時地圖會退到背景、畫面上只顯示鏡像（並<b>不會</b>取代地圖）
</td>
</tr>
</table>

兩個都試試，哪個在你的車機上表現好就用哪個。兩者顯示的是同一個鏡像，隨時可以切換——鏡像啟動後，打開另一個入口會直接顯示，不會再次要求權限。

> **💡 小技巧**
> 如果之前開過 <span class="icon-name"><img src="/images/icon_launcher.png" width="20" align="middle" alt=""> **ScreenOnAuto**</span>（全螢幕入口），現在想改用 <span class="icon-name"><img src="/images/icon_legacy.png" width="20" align="middle" alt=""> **ScreenOnAuto (Legacy)**</span>，建議先在車機上打開地圖 app（例如 Google 地圖）再啟動 Legacy 鏡像。這樣車機會把地圖 app 重新設回預設地圖，地圖相關的操作就不會被全螢幕鏡像佔用。

## 開始鏡像

### 開啟「自動開始鏡像」（建議）

1. 在手機的 app 中開啟[**自動開始鏡像**](/docs/zh-TW/settings/#auto_start_mirror)（只需設定一次）。
2. 把手機連上車機，在 Android Auto 啟動器點任一個 ScreenOnAuto 入口（<img src="/images/icon_launcher.png" width="24" align="middle" alt="ScreenOnAuto 圖示"> 或 <img src="/images/icon_legacy.png" width="24" align="middle" alt="ScreenOnAuto (Legacy) 圖示">）。
3. 手機會自動跳出螢幕擷取權限對話框——拿起手機點**立即開始**（Start now）：

   <img src="/images/how-to-use/capture-dialog.jpg" width="360" alt="手機上的螢幕擷取權限對話框">

   如果手機原本在休眠，螢幕會自己亮起；如果設有 PIN、圖形或指紋鎖，請先解鎖，對話框就會出現。如果已用 ADB 預先授權，就不會有對話框：鏡像會直接開始，解鎖手機之前，車機上顯示的是鎖定畫面。

4. 手機畫面出現在車機上：

   ![手機畫面鏡像到車機](/images/how-to-use/mirror-active.png)

> **ℹ️ 說明**
> 權限對話框是 Android 的規定——每次開始鏡像時出現一次，不是每次切換畫面都會跳。若未開啟「自動開始鏡像」，點入口只會打開鏡像畫面；在你自己啟動之前不會擷取任何內容。

### 手動開始

如果想維持**自動開始鏡像**關閉：

1. 在手機上打開 ScreenOnAuto，點**開始鏡像**，並在權限對話框點**立即開始** (Start now)。
2. 在車機上打開任一個 ScreenOnAuto 入口——鏡像已在執行，會立即顯示。

（順序不拘——也可以先在車機上打開入口，再回手機點**開始鏡像**。）

### 跳過權限對話框

不想每個工作階段都跳對話框？可以用 ADB 預先授權一次——見 [使用 ADB 授予鏡像權限](/docs/zh-TW/grant-mirror-permission-via-adb/)。再開啟[**在背景開始鏡像**](/docs/zh-TW/settings/#silent_car_start)，ScreenOnAuto 的設定頁也不會跳到手機前景：在車機上點入口後，手機上什麼都不會出現，鏡像直接開始。

有 Shizuku 或 root 的話，開啟[**開始鏡像時不再詢問**](/docs/zh-TW/settings/#root_skip_consent)就有同樣的效果，不需要電腦。

## 停止鏡像

以下任一方式都可以：

- **斷開車機連線** — 鏡像自動停止（預設開啟的[「斷線時停止」](/docs/zh-TW/settings/#stop_on_disconnect)設定）。
- 點手機常駐通知上的**停止鏡像**。
- 在 app 裡點**停止鏡像**。

## 設定說明

每個設定的用途、什麼時候該開、有哪些限制，都寫在[設定說明](/docs/zh-TW/settings/)裡，旁邊還有可以實際操作的設定畫面。

## 疑難排解

### 鏡像與畫面

#### 入口打開了但畫面空白

鏡像尚未啟動；看看手機上是否有權限對話框，或在 app 裡點**開始鏡像**。

#### 畫面周圍有黑邊

手機和車機螢幕比例不同所致。點鏡像畫面上的[**鎖定方向**](/docs/zh-TW/settings/#map_action_force_landscape)按鈕（或開啟設定中的[**連線時鎖定方向**](/docs/zh-TW/settings/#force_landscape)）。也可以用[**調整鏡像寬度、調整鏡像高度**](/docs/zh-TW/settings/#vd_gap)把畫面放大、蓋掉黑邊（邊緣會被切掉一點），設定說明裡有示意圖。若要完全貼合車機可用的畫面，請開啟特權功能中的[**讓手機畫面比例對齊車機**](/docs/zh-TW/settings/#root_display_override)（需要 Shizuku 或 root）。

如果黑邊是裁切後才出現的，請在[**裁切鏡像畫面**](/docs/zh-TW/settings/#mirror_crop)開啟**裁切框維持車機比例**；有 Shizuku 或 root 的話，也可以改用**填滿車機螢幕**。

#### 版面變動後畫面被拉伸/變形

分割檢視中可視區域變大或變小時就會發生。旋轉手機、讓畫面在直式與橫式之間切換一次，就能恢復正常（若開著**鎖定方向**，請先用畫面上的按鈕解除）。另外也有兩個設定可以改善：

- 開啟[**設定 → 進階 → 固定鏡像尺寸**](/docs/zh-TW/settings/#nav_fixed_size)，鏡像會維持原尺寸不變形（可能被部分遮住）。只適用於全螢幕的 <span class="icon-name"><img src="/images/icon_launcher.png" width="20" align="middle" alt=""> **ScreenOnAuto**</span> 入口。
- 開啟[**設定 → 進階 → 自繪鏡像**](/docs/zh-TW/settings/#self_draw)。鏡像畫面改由 app 自行繪製，不再交給系統縮放，分割檢視時就不會變形。耗電略增，切換後於下次開始鏡像時生效。[**讓手機畫面比例對齊車機**](/docs/zh-TW/settings/#root_display_override)（特權功能）以另一種方式解決同一個問題，兩者可以同時開啟。

#### 日間模式時，鏡像旁出現白邊

在 **ScreenOnAuto** 入口，畫面沒填滿的地方會露出 Android Auto 自己的背景，日間模式時是淺色的。開啟[**自繪鏡像**](/docs/zh-TW/settings/#self_draw)，下次開始鏡像後，白邊就會變成黑邊。

#### 橫放時，某個 app 的側邊有黑邊

如果其他 app 都能填滿畫面，黑邊通常來自手機的鏡頭開孔（瀏海）：app 沒有使用那一條區域時，Android 會讓它保持黑色。三星手機請到**設定 → 顯示**裡的相機鏡頭開孔設定，把該 app 改為全螢幕。

#### 聲音比畫面慢

先開啟[**自繪鏡像**](/docs/zh-TW/settings/#self_draw)，再用[**影像延遲**](/docs/zh-TW/settings/#video_delay)把畫面往後延，直到和聲音對上。

#### 拖曳沒有反應，或從畫面中央開始

在 **ScreenOnAuto** 入口，Android Auto 只告訴 app 拖曳移動了多少，不會告訴它從哪裡開始。請先點一下要拖的地方，停大約半秒再拖；或改用 **ScreenOnAuto (Legacy)**，滑動會從手指的位置開始。詳細說明見[**觸控轉發**](/docs/zh-TW/settings/#accessibility_access)。

#### 鏡像時 Android Auto 的 Google 地圖變黑

在 Android 15 以上，只要有 app 在擷取螢幕（所有鏡像 app 都必須這麼做），Android 就會隱藏它認為含有敏感內容的 app，而 Google 地圖可能被列入其中。這時 Android Auto 的地圖會一直是黑的，直到停止鏡像；換成其他鏡像 app 或地圖 app 也一樣。解決方法是開啟**設定 → 開發人員選項 → 停用螢幕畫面分享防護**。如果看不到開發人員選項，請在設定中搜尋**版本號碼**，連點 7 次。開啟後，分享螢幕時 Android 也不會再隱藏含有一次性驗證碼的通知，如果你在意這點，就不要開啟。開啟後請停止鏡像再重新開始，這個設定要等開始鏡像時才會生效。

#### Android Auto 導覽列無法隱藏

車機畫面上的 **Android Auto 導覽列**是 Android Auto 自己繪製的，app 無法隱藏。

### 特權功能（Shizuku / root）

#### 以 ADB 啟動的 Shizuku 會在插上車機時被關閉

USB 接上或拔離都會重啟 ADB，Shizuku 也跟著停止。重新啟動 Shizuku，ScreenOnAuto 就會自行重新連上；原因以及如何用 Shizuku-Next 自動重啟，見設定說明的[**特權功能 → 連線**](/docs/zh-TW/settings/#root_status)。

#### 螢幕關閉後如何再喚醒

開啟[**關閉手機螢幕**](/docs/zh-TW/settings/#root_screen_off)後，觸控面板會隨螢幕一同斷電，因此點手機不會有反應。點車機畫面上的[**自動調暗**](/docs/zh-TW/settings/#map_action_auto_dim)按鈕即可——切換自動調暗會喚醒螢幕（前提是已在[**畫面按鈕 → 功能按鈕**](/docs/zh-TW/settings/#category_control_buttons)中開啟它，該按鈕預設為關閉）；或連按手機電源鍵**兩次**，因為第一下是讓系統進入休眠。停止鏡像或中斷 Android Auto 也會讓螢幕恢復。
