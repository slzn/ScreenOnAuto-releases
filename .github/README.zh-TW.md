# <img src="../images/icon_launcher.png" width="36" align="center"> ScreenOnAuto

[English](../README.md) | [Português (Brasil)](README.pt-BR.md) | [Español](README.es.md) | [Deutsch](README.de.md) | [Français](README.fr.md) | [Italiano](README.it.md) | [Türkçe](README.tr.md) | [العربية](README.ar.md) | [한국어](README.ko.md) | [Русский](README.ru.md) | [Tiếng Việt](README.vi.md) | [Bahasa Indonesia](README.id.md) | [日本語](README.ja.md) | [ไทย](README.th.md)

*🌐 [官方網站](https://screenonauto.lzn.idv.tw/zh-TW/)*

> 將您的手機螢幕鏡像至 Android Auto 顯示器，並支援透過多媒體按鈕控制手機播放。
>
> **完全免費，所有功能無需額外付費。**

<p align="center"><a href="https://youtu.be/C4LEWnwwr-Y"><img src="../images/intro-video/zh-TW-readme.webp" width="640" alt="把手機畫面鏡像到 Android Auto｜ScreenOnAuto"><br>▶ 把手機畫面鏡像到 Android Auto｜ScreenOnAuto (0:48)</a></p>

> [!IMPORTANT]
> **安裝方式：**
> - **建議：透過 Play 商店安裝**，任何 Android 版本都適用：每半小時一輪報名，之後 25 分鐘內安裝（**商店搜尋不到**）。Android Auto 直接就能使用，不需要額外設定。[前往報名 →](https://screenonauto.lzn.idv.tw/join/?lang=zh-TW)
> - **Android 13 以下（含）** — 也可以用 KingInstaller sideload 安裝 APK（[步驟見下方](#替代方式--android-13-以下含透過-kinginstaller-sideload)）。
> - **有 AAWireless 轉接器？** — 任何 Android 版本也都可以直接安裝 APK（[步驟見下方](#替代方式--使用-aawireless-轉接器)）。

## 功能介紹

- **螢幕鏡像** — 即時將手機螢幕內容顯示於 Android Auto 車機上
- **媒體工作階段代理** — 透過 Android Auto 原生媒體介面控制手機上的任意播放器
- **自動調暗** — 閒置鏡像時自動調暗手機螢幕亮度（可設定 15/30/60/120 秒延遲）
- **夜間調暗** — 夜間自動調暗車機上的鏡像畫面，跟隨車機的日夜模式（也可設為一律），強度可調，並可在畫面上顯示開關。在進階設定中開啟；使用「ScreenOnAuto」鏡像時手機螢幕也會一起變暗（開啟自繪鏡像則不會）
- **自動啟動** — 在車機畫面上開啟 ScreenOnAuto 或 ScreenOnAuto (Legacy) 時自動開始鏡像
- **外部控制** — 以 Intent 啟動、停止或切換鏡像，可來自自動化應用程式、主畫面捷徑或 ADB — [從其他應用程式控制鏡像](https://github.com/slzn/ScreenOnAuto-releases/wiki/從其他應用程式控制鏡像)
- **防止進入休眠** — 鏡像期間防止手機螢幕進入休眠
- **斷線自動停止** — Android Auto 斷線後自動停止鏡像
- **自動開啟應用程式** — 鏡像啟動且 Android Auto 連線後，自動在手機上開啟指定的應用程式
- **只鏡像這個應用程式** *(Android 15+)* — 只將自動開啟的應用程式送到車機，而非整個畫面，手機上的其他操作不會出現在車機。需要先[透過 ADB 預先授予](https://github.com/slzn/ScreenOnAuto-releases/wiki/使用-ADB-授予鏡像權限)螢幕擷取權限；離開該應用程式時車機畫面會空白
- **鎖定方向** — 鏡像期間將手機固定為橫向（可反向）或直式，或配合車機畫面形狀；連線時自動啟動，並提供畫面開關
- **快捷啟動** — 在 Android Auto 鏡像畫面上新增最多 4 個應用程式快捷啟動按鈕；長按可修改車機上顯示的文字
- **畫面按鈕** — 在畫面按鈕頁中個別顯示/隱藏鏡像畫面按鈕：鎖定方向、自動調暗、夜間調暗、手機的返回/主畫面/最近應用程式（最多同時 4 個）
- **按鈕位置** — Legacy 鏡像可將按鈕靠左對齊、避開手機導覽列，或設定按鈕（及捷徑列）與邊緣的距離，避開車機本身的控制鍵
- **鏡像微調** — 進階設定可微調鏡像寬度/高度，修正車機裁切畫面邊緣的問題；該處的**自繪鏡像**也能避免分割檢視時的變形
- **裁切鏡像畫面** — 切掉手機畫面的邊緣，例如狀態列或自由視窗周圍的空白，並放大其餘部分；可直接拖曳預覽上的框，或逐邊輸入像素，也可以讓裁切後的畫面剛好填滿車機，不留黑邊。需開啟自繪鏡像
- **儀表板鏡像** — 在方向盤後方的儀表板也顯示手機畫面，並可單獨裁切；車子須提供儀表板畫面給 Android Auto。需開啟自繪鏡像
- **觸控轉發** *（實驗性功能）* — 在車機畫面上點擊/滑動/雙指縮放即可操控手機

## 特權功能

選用功能，需要 [Shizuku](https://shizuku.rikka.app/)（建議使用 [Shizuku-Next](https://github.com/rushiranpise/Shizuku-Next)）或 root；沒有的話，其他功能完全不受影響。

| 功能 | 說明 |
|---|---|
| **關閉手機螢幕** | 自動調暗啟動時直接切斷手機背光，車機上的鏡像照常顯示——省電，夜間也不會讓手機照亮車內 |
| **真實觸控注入** | 將車機上的觸控以真實手指動作送到手機，因此**長按、拖曳與多指操作**在 Legacy 鏡像上都能運作 |
| **讓手機畫面比例對齊車機** | 鏡像期間將手機畫面調整為車機的長寬比，從源頭消除黑邊與分割畫面的變形——車機尺寸會自動偵測 |

另外，搭配 Shizuku 或 root 還可以使用：

- **開始鏡像時不再詢問** *(Android 10+)* — 每次開始鏡像時略過系統的螢幕擷取確認視窗，不需要電腦
- **手機導覽按鈕** — 不需啟用無障礙服務即可使用返回/主畫面/最近應用程式；請在**畫面按鈕 → 功能按鈕**中開啟
- **手機深色模式跟隨車機日夜** *（Android 10 以上）* — 鏡像期間，手機的淺色/深色主題跟著 Android Auto 的日夜模式切換
- **鏡像時的字型大小** — 鏡像期間讓手機使用另一個字型大小
- **鏡像時的導覽模式** *（Android 10 以上）* — 鏡像期間把手機切換成手勢操作、雙按鈕操作或三按鈕操作
- **鏡像時的桌面** — 鏡像期間把手機換成另一個啟動器，例如在**讓手機畫面比例對齊車機**改變螢幕形狀時，不會打亂圖示排列的啟動器

鏡像結束後，手機原本的主題、字型大小、導覽模式與啟動器會自動還原。

Shizuku 在手機接上或拔離車機時都會停止，[Shizuku-Next](https://github.com/rushiranpise/Shizuku-Next) 可以自動重新啟動它：見設定說明的[特權功能 → 連線](https://screenonauto.lzn.idv.tw/docs/zh-TW/settings/#root_status)。螢幕關閉後不知道怎麼喚醒？請見[疑難排解](https://github.com/slzn/ScreenOnAuto-releases/wiki/如何使用#特權功能shizuku--root)。

## 系統需求

- Android 7.0（API 24）以上
- 手機已安裝 Android Auto
- 支援 Android Auto 的車機
- （選用）[Shizuku](https://shizuku.rikka.app/)（建議使用 [Shizuku-Next](https://github.com/rushiranpise/Shizuku-Next)）或 root——用於[特權功能](#特權功能)

## 安裝步驟

### 透過 Play 商店安裝（建議）

任何 Android 版本都適用，Android Auto 直接就能使用、不需要額外設定（Android Auto 只接受從 Play 商店安裝的 App，而 Android 14 起 KingInstaller 已無法使用）。這是 Google Play 的內部測試，內容與 GitHub 版本相同，只是 Play 商店搜尋不到：到[**安裝頁面報名**](https://screenonauto.lzn.idv.tw/join/?lang=zh-TW)，每 30 分鐘一輪，你報名的那一輪截止幾分鐘後就會出現安裝連結。完整步驟請見 [**透過 Google Play 測試計畫安裝**](https://github.com/slzn/ScreenOnAuto-releases/wiki/透過-Google-Play-測試計畫安裝)。

### 替代方式 — Android 13 以下（含）：透過 KingInstaller sideload

> **為什麼需要 KingInstaller？**  
> Android Auto 要求 app 必須透過 Google Play 商店安裝。直接安裝 APK 會讓系統記錄安裝來源為瀏覽器或檔案管理器，導致 Android Auto 拒絕使用。KingInstaller 能以 Google Play 商店身份安裝 APK，解決此限制。

#### 第一步 — 安裝 KingInstaller

1. 前往 [KingInstaller Releases](https://github.com/fcaronte/KingInstaller/releases/latest)，下載最新版 `KingInstaller-*.apk`
2. 允許瀏覽器或檔案管理器**安裝不明應用程式**——第一次開啟 APK 時 Android 會詢問
3. 開啟 `KingInstaller-*.apk` 並點選**安裝**

#### 第二步 — 透過 KingInstaller 安裝 ScreenOnAuto

1. 從 [最新版本](https://github.com/slzn/ScreenOnAuto-releases/releases/latest) 頁面下載最新的 `ScreenOnAuto-*.apk`
2. 開啟 **KingInstaller**，點一下選擇檔案的按鈕，挑選已下載的 APK
3. 點選 **Install as king** — KingInstaller 會以 Google Play 商店身份完成安裝

### 替代方式 — 使用 AAWireless 轉接器

> **適用情況**：你有 AAWireless 轉接器，想直接安裝 APK、不經過 Google Play；在 Play 無法安裝的環境（例如使用沙盒化 Google Play 的 GrapheneOS）也能用。在真車上，Android Auto 會忽略自己的**不明來源**設定，要靠轉接器的 Developer Mode 才會生效，所以**沒有轉接器就無法使用這個方法**。

1. 從 [最新版本](https://github.com/slzn/ScreenOnAuto-releases/releases/latest) 頁面下載最新的 `ScreenOnAuto-*.apk` 並安裝，Android 詢問時請允許瀏覽器或檔案管理器**安裝不明應用程式**
2. 透過轉接器將手機連上車機。在 **AAWireless** app 中關閉 **Passthrough mode**，並開啟 **Developer Mode**
3. 在手機的 Android Auto 設定中開啟**開發人員設定**，將**應用程式模式**設為**開發人員**，並開啟**不明來源**
   - 找不到開發人員設定？連續點選**版本和權限資訊** 10 次，再開啟 ⋮ 選單
4. 重新啟動手機

## 在 Android Auto 中驗證

**無論你用哪種方式安裝**——KingInstaller sideload、Play 商店或 AAWireless 方式——都適用此段。

在手機上前往 **設定 → 已連結的裝置 → Android Auto → 自訂啟動器**。您應可看到這 **兩個** ScreenOnAuto 項目：

| 圖示 | 名稱 | 功能 |
|---|---|---|
| <img src="../images/icon_launcher.png" width="48"> | **ScreenOnAuto** | 將手機螢幕鏡像至 Android Auto，取代地圖位置達到全螢幕顯示 |
| <img src="../images/icon_legacy.png" width="48"> | **ScreenOnAuto (Legacy)** | 使用舊版投影路徑鏡像手機螢幕，可與地圖並列顯示 |

較舊的 Android Auto 還會多列一個 **ScreenOnAuto 媒體控制器**；沒看到也正常，媒體控制照樣能用。若上述**兩個**項目有任何一個缺失：sideload 安裝請重新透過 KingInstaller 安裝，Play 安裝請確認已安裝完成，再重新開啟 Android Auto。若使用 AAWireless 方式，請確認 Developer Mode 與不明來源仍維持開啟。

安裝完成後，請見 **[如何使用](https://github.com/slzn/ScreenOnAuto-releases/wiki/如何使用)** 了解如何在車上啟動鏡像。各項設定的說明請見 **[設定說明](https://screenonauto.lzn.idv.tw/docs/zh-TW/settings/)**。

## 權限說明

| 權限 | 用途 |
|---|---|
| 螢幕擷取（MediaProjection） | 螢幕鏡像 |
| 通知存取服務 | 媒體工作階段代理 |
| 在其他應用程式上層顯示 | 自動調暗、鎖定方向與夜間調暗 |
| 修改系統設定 | Android 16 以上平板模式下的鎖定方向 |
| 無障礙服務 | 觸控轉發與返回／主畫面／最近應用程式按鈕（使用特權功能時不需要） |

> **小提示：** 若希望每次鏡像時不再顯示螢幕擷取權限對話框，可透過 ADB 預先授予此權限——請參閱[使用 ADB 授予鏡像權限](https://github.com/slzn/ScreenOnAuto-releases/wiki/使用-ADB-授予鏡像權限)。 這也是解鎖**只鏡像這個應用程式**的方式。有 Shizuku 或 root 的話，開啟[**開始鏡像時不再詢問**](https://screenonauto.lzn.idv.tw/docs/zh-TW/settings/#root_skip_consent)就有同樣的效果，不需要電腦。

## 隱私權

- **ScreenOnAuto 沒有網路權限**，因此無法把任何資料傳出手機。鏡像畫面、觸控與媒體資訊只會透過 Android Auto 連線，在手機與車機之間傳送。
- 沒有廣告、沒有分析追蹤，也不需要帳號。
- 通知存取服務只用來讀取正在播放的內容（媒體工作階段），不會讀取你的通知。無障礙服務只負責送出觸控與返回／主畫面／最近應用程式動作，不會讀取螢幕上的內容。
- [安裝頁面](https://screenonauto.lzn.idv.tw/join/?lang=zh-TW)只使用你 Google 帳號的電子郵件地址，用來把你加進該輪的 Play 測試者名單；該輪的安裝時段結束後，名單就會清除。

完整說明：[隱私權政策](https://screenonauto.lzn.idv.tw/docs/zh-TW/privacy-policy/)

## 已知限制

- **鏡像期間手機螢幕必須開著**——鏡像的就是手機當下的畫面。可用**防止進入休眠**保持喚醒、用**自動調暗**省電；有 Shizuku 或 root 時，可改用「關閉手機螢幕」。
- **受 DRM 保護的內容無法鏡像** — Netflix、Disney+ 等 app 在鏡像畫面上會顯示黑畫面。這是 Android 平台的限制，app 無法繞過。
- **鏡像時 Android Auto 的 Google 地圖可能變黑（Android 15 以上）** — 只要有 app 在擷取螢幕，Android 就會隱藏它認為含有敏感內容的 app，Google 地圖可能被列入其中。開啟**開發人員選項 → 停用螢幕畫面分享防護**即可解決；開啟後，分享螢幕時 Android 也不會再隱藏含有一次性驗證碼的通知。這個設定要等下次開始鏡像才會生效，完整步驟請見 [如何使用](https://github.com/slzn/ScreenOnAuto-releases/wiki/如何使用#鏡像時-android-auto-的-google-地圖變黑)。
- 車機畫面上的 **Android Auto 導覽列**由 Android Auto 自行繪製，無法隱藏。

## 免責聲明

開車時請專注路況，切勿操作此應用程式。

本專案與 Google 無任何關聯，亦未獲其認可或贊助。Android Auto 為 Google LLC 之商標。

ScreenOnAuto 依現狀提供，不附任何保證，使用風險由你自行承擔。詳見[使用條款](https://screenonauto.lzn.idv.tw/docs/zh-TW/terms-of-use/)。

## 協助翻譯

App 的介面文字在 [Crowdin](https://crowdin.com/project/screenonauto) 上翻譯，如果你的語言翻得不自然或有錯，登入後直接提出更好的譯法即可，不需要用 Git。也歡迎對 [`app-strings/`](../app-strings/) 發 pull request 修正。做法請見[翻譯說明](../app-strings/README.md)。

## 特別感謝

- **Jurek Harla** — 重新設計了 ScreenOnAuto、ScreenOnAuto (Legacy) 與媒體控制器的圖示，讓它們完整落在 Android 的圓形圖示範圍內（v1.9.2）。

## 贊助

如果這個 App 對您有幫助，歡迎捐款支持或請我喝杯珍珠奶茶 🧋

[![Donate via PayPal](https://img.shields.io/badge/Donate-PayPal-blue?logo=paypal)](https://paypal.me/slzn0124)
[![Buy me a bubble tea](https://img.shields.io/badge/Buy%20me%20a%20bubble%20tea-🧋-orange)](https://www.paypal.com/ncp/payment/NSZL98LMSGYWE)
