---
title: "사용 방법"
description: "휴대전화를 차량에 연결한 뒤 ScreenOnAuto 미러링을 시작하는 방법: 두 가지 미러링 항목의 차이와 시작 절차를 단계별로 안내합니다."
lang: ko
slug: how-to-use
permalink: /docs/ko/how-to-use/
date: 2026-08-14
last_modified_at: 2026-12-23
---

# 사용 방법


> **ℹ️ 참고**
> **시작하기 전에** 다음을 확인하세요:
> - ScreenOnAuto가 설치되어 있고 Android Auto 런처에 ScreenOnAuto 항목 두 개(<span class="icon-name"><img src="/images/icon_launcher.png" width="20" align="middle" alt=""> **ScreenOnAuto**</span>, <span class="icon-name"><img src="/images/icon_legacy.png" width="20" align="middle" alt=""> **ScreenOnAuto (Legacy)**</span>)가 보입니다.
> - 휴대전화에서 앱을 한 번 열어 요청되는 권한을 부여했습니다.

## 두 가지 미러링 항목

Android Auto의 앱 런처에는 미러링 항목이 **두 개**(<span class="icon-name"><img src="/images/icon_launcher.png" width="20" align="middle" alt=""> **ScreenOnAuto**</span>, <span class="icon-name"><img src="/images/icon_legacy.png" width="20" align="middle" alt=""> **ScreenOnAuto (Legacy)**</span>) 표시됩니다. 둘 다 같은 휴대전화 화면을
미러링하며, 차이는 차량 화면에 *어떻게* 표시되는지에 있습니다:

![ScreenOnAuto 항목이 표시된 Android Auto 런처](/images/how-to-use/aa-launcher.png)

<table class="entry-pair" role="presentation">
<tr>
<td width="50%" valign="top">
<img src="/images/icon_launcher.png" width="32" align="middle" alt=""> <b>ScreenOnAuto</b><br>
<p><img src="/images/how-to-use/nav-fullscreen.png" width="100%" alt="ScreenOnAuto 전체 화면 미러링"></p>
전체 화면 — 지도 영역을 대체합니다
</td>
<td width="50%" valign="top">
<img src="/images/icon_legacy.png" width="32" align="middle" alt=""> <b>ScreenOnAuto (Legacy)</b><br>
<p><img src="/images/how-to-use/legacy-split.png" width="100%" alt="지도와 나란히 표시된 ScreenOnAuto (Legacy)"></p>
<b>화면이 충분히 큰 차량</b>에서는 분할 화면으로 <b>지도와 나란히</b> 표시될 수 있습니다. 화면이 작으면 지도가 그냥 뒤로 물러나고 미러링만 표시됩니다(지도를 <b>대체하지는</b> 않습니다)
</td>
</tr>
</table>

둘 다 사용해 보고 헤드유닛에서 더 잘 동작하는 쪽을 쓰세요. 두 항목은 같은 미러링을
보여 주며 언제든지 서로 전환할 수 있습니다 — 미러링이 이미 실행 중이라면 다른 항목을
열었을 때 권한을 다시 묻지 않고 바로 표시됩니다.

> **💡 팁**
> 전에 <span class="icon-name"><img src="/images/icon_launcher.png" width="20" align="middle" alt=""> **ScreenOnAuto**</span>(전체 화면 항목)를 열었다가 이제 <span class="icon-name"><img src="/images/icon_legacy.png" width="20" align="middle" alt=""> **ScreenOnAuto (Legacy)**</span> 를
> 쓰고 싶다면, 먼저 차량 화면에서 지도 앱(예: Google 지도)을 연 다음 Legacy 미러링을
> 시작하세요. 그러면 지도 앱이 다시 차량 화면의 기본 지도로 설정되어, 지도 관련 기능이
> 전체 화면 미러링에 넘어가지 않습니다.

## 미러링 시작하기

### 자동 미러링 시작을 켠 경우 (권장)

1. 휴대전화의 앱에서 [**자동 미러링 시작**](/docs/ko/settings/#auto_start_mirror)을 켭니다(최초 1회 설정).
2. 휴대전화를 차량에 연결하고 Android Auto 런처에서 ScreenOnAuto 항목
   (<img src="/images/icon_launcher.png" width="24" align="middle" alt="ScreenOnAuto 아이콘"> 또는
   <img src="/images/icon_legacy.png" width="24" align="middle" alt="ScreenOnAuto (Legacy) 아이콘">)을 누릅니다.
3. 휴대전화에 화면 캡처 권한 대화상자가 자동으로 표시됩니다 — 휴대전화를 들고 **지금
   시작**을 누르세요:

   <img src="/images/how-to-use/capture-dialog.jpg" width="360" alt="휴대전화에 표시된 화면 캡처 권한 대화상자">

   휴대전화가 절전 상태였다면 화면이 저절로 켜집니다. PIN, 패턴 또는 지문으로 잠겨 있다면 먼저 잠금을 해제하세요. 그러면 대화상자가 나타납니다. ADB로 권한을 미리 부여했다면 대화상자 없이 바로 미러링이 시작되며, 휴대전화 잠금을 해제할 때까지 차량에는 잠금 화면이 표시됩니다.

4. 휴대전화 화면이 헤드유닛에 나타납니다:

   ![헤드유닛에 미러링된 휴대전화 화면](/images/how-to-use/mirror-active.png)

> **ℹ️ 참고**
> 권한 대화상자는 Android의 요구 사항입니다 — 화면이 바뀔 때마다가 아니라 미러링을 시작할
> 때마다 한 번씩 표시됩니다. *자동 미러링 시작*이 꺼져 있으면 항목을 눌러도 미러링 화면만
> 열릴 뿐, 직접 시작하기 전까지는 아무것도 캡처되지 않습니다.

### 직접 시작하기

**자동 미러링 시작**을 꺼 두고 싶다면:

1. 휴대전화에서 ScreenOnAuto를 열고 **미러링 시작**을 누른 다음, 권한 대화상자에서
   **지금 시작**을 누릅니다.
2. 차량 화면에서 ScreenOnAuto 항목 중 하나를 엽니다 — 미러링이 이미 실행 중이므로 바로
   표시됩니다.

(순서는 상관없습니다 — 항목을 먼저 열고 나중에 **미러링 시작**을 눌러도 됩니다.)

### 권한 대화상자 건너뛰기

매번 대화상자가 나오는 것이 번거롭다면 ADB로 한 번만 미리 권한을 부여할 수 있습니다 —
[ADB로 미러링 권한 부여](/docs/ko/grant-mirror-permission-via-adb/)를 참고하세요. 여기에 [**백그라운드에서 미러링 시작**](/docs/ko/settings/#silent_car_start)까지 켜면 ScreenOnAuto 설정 화면도 휴대전화에 뜨지 않습니다. 차량에서 항목을 누르면 휴대전화에는 아무것도 나타나지 않고 바로 미러링이 시작됩니다.

Shizuku 또는 루트가 있으면 컴퓨터 없이 [**미러링을 시작할 때 묻지 않기**](/docs/ko/settings/#root_skip_consent) 스위치로 같은 효과를 얻을 수 있습니다.

## 미러링 중지하기

다음 중 아무 방법이나 사용할 수 있습니다:

- **차량과의 연결 해제** — 미러링이 자동으로 중지됩니다(기본값인 [*연결 해제 시 중지*](/docs/ko/settings/#stop_on_disconnect)
  설정).
- 휴대전화의 상시 알림에서 **미러링 중지**를 누릅니다.
- 앱에서 **미러링 중지**를 누릅니다.

## 설정 안내

각 설정이 하는 일, 켜야 할 때, 제한 사항은 [설정 안내](/docs/ko/settings/)에서 설명합니다. 직접 눌러 볼 수 있는 설정 화면도 함께 있습니다.

## 문제 해결

### 미러링과 화면

#### 항목은 열리는데 화면이 비어 있음

아직 미러링이 시작되지 않았습니다. 휴대전화에 권한 대화상자가 떠 있는지 확인하거나 앱에서 **미러링 시작**을 눌러 시작하세요.

#### 화면 주변에 검은 여백이 있음

휴대전화와 차량 화면의 화면비가 다르기 때문입니다. 미러링 화면의 [**화면 방향 고정**](/docs/ko/settings/#map_action_force_landscape) 버튼(또는 설정의 [**연결 시 화면 방향 고정**](/docs/ko/settings/#force_landscape))을 사용하세요.
차량에서 쓸 수 있는 화면 영역에 정확히 맞추려면 특권 기능의 [**휴대전화 화면을 차량 화면 비율에 맞추기**](/docs/ko/settings/#root_display_override)를 켜세요(Shizuku 또는 루트 필요). [**미러링 너비 조정, 미러링 높이 조정**](/docs/ko/settings/#vd_gap)으로 화면을 키워 검은 띠를 덮을 수도 있습니다(가장자리가 조금 잘립니다). 설정 안내에 그림으로 설명되어 있습니다.

화면을 자른 뒤에 검은 여백이 생겼다면 [**미러링 화면 자르기**](/docs/ko/settings/#mirror_crop)에서 **자르기 영역을 차량 화면 비율로 유지** 옵션을 켜세요. Shizuku 또는 루트가 있으면 **차량 화면 채우기** 옵션을 대신 사용할 수도 있습니다.

#### 레이아웃이 바뀐 뒤 화면이 늘어나거나 찌그러져 보임

분할 화면에서 표시 영역이 커지거나 작아질 때 생깁니다. 휴대전화를 회전해 화면이 세로와 가로 사이에서 한 번 바뀌면 원래대로 돌아옵니다(**화면 방향 고정**이 켜져 있다면 먼저 화면 버튼으로 해제하세요).
다음 두 설정으로도 해결할 수 있습니다:

- [**설정 → 고급 → 미러링 크기 고정**](/docs/ko/settings/#nav_fixed_size)을 켜세요. 그러면 화면이 찌그러지는 대신 크기를 유지합니다(일부가 가려질 수 있습니다). 전체 화면 <span class="icon-name"><img src="/images/icon_launcher.png" width="20" align="middle" alt=""> **ScreenOnAuto**</span> 항목에만 적용됩니다.
- [**설정 → 고급 → 직접 그리기 미러링**](/docs/ko/settings/#self_draw)을 켜세요. 그러면 시스템 확대·축소에 맡기지 않고 앱이 직접 미러링 화면을 그리므로 분할 화면에서 더 이상 왜곡되지 않습니다. 배터리를 조금 더 사용하며, 다음에 미러링을
  시작할 때부터 적용됩니다. [**휴대전화 화면을 차량 화면 비율에 맞추기**](/docs/ko/settings/#root_display_override)(특권 기능)는 같은 문제를 다른 방식으로 해결하며, 두 기능을 함께 켤 수 있습니다.

#### 주간 모드에서 화면 옆에 흰 띠가 보임

**ScreenOnAuto** 항목에서는 화면이 채우지 못한 공간에 Android Auto 자체 배경이 보이는데, 주간 모드에서는 밝은색입니다. [**직접 그리기 미러링**](/docs/ko/settings/#self_draw) 기능을 켜면 다음에 미러링을 시작할 때부터 띠가 검은색이 됩니다.

#### 가로 화면에서 특정 앱만 옆에 검은 띠가 보임

다른 앱은 화면을 꽉 채운다면 대개 휴대전화의 카메라 컷아웃(노치) 때문입니다. Android는 그 영역을 사용하지 않는 앱에서 그 부분을 검게 남겨 둡니다. 삼성 휴대전화에서는 **설정 → 디스플레이**의 카메라 컷아웃 설정에서 해당 앱을 전체 화면으로 바꾸세요.

#### 소리가 화면보다 늦음

[**직접 그리기 미러링**](/docs/ko/settings/#self_draw) 기능을 켠 다음, 소리와 맞을 때까지 [**영상 지연**](/docs/ko/settings/#video_delay) 설정으로 화면을 늦추세요.

#### 드래그가 되지 않거나 화면 가운데에서 시작됨

**ScreenOnAuto** 항목에서는 Android Auto가 드래그한 거리만 앱에 알려 주고 시작 위치는 알려 주지 않습니다. 원하는 곳을 먼저 탭하고 0.5초쯤 기다린 뒤 드래그하세요. 또는 손가락 위치에서 스와이프가 시작되는 **ScreenOnAuto (Legacy)** 항목을 사용하세요. 자세한 내용: [**터치 전달**](/docs/ko/settings/#accessibility_access).

#### 미러링 중 Android Auto의 Google 지도가 검게 변함

Android 15 이상에서는 앱이 화면을 캡처하는 동안(모든 미러링 앱은 화면을 캡처해야 합니다) Android가 민감하다고 판단한 앱을 숨기는데, Google 지도가 그 목록에 들어갈 수 있습니다. 그러면 미러링을 멈출 때까지 Android Auto의 지도가 검은 화면으로 남으며, 다른 미러링 앱이나 지도 앱에서도 마찬가지입니다. 해결하려면 **설정 → 개발자 옵션 → 화면 공유 보호 기능 사용 안함**을 켜세요. 개발자 옵션이 보이지 않으면 설정에서 **빌드 번호**를 검색해 7번 누르세요. 이 설정을 켜면 화면을 공유하는 동안 일회용 코드가 담긴 알림도 숨겨지지 않으니, 이 점이 중요하다면 꺼 두세요. 설정을 켠 뒤에는 미러링을 멈췄다가 다시 시작하세요. 이 설정은 미러링을 시작할 때만 적용됩니다.

#### Android Auto 내비게이션 바가 사라지지 않음

차량 화면의 **Android Auto 내비게이션 바**는 Android Auto가 직접 그리는 것이라 앱에서 숨길 수 없습니다.

### 특권 기능 (Shizuku / 루트)

#### ADB로 시작한 Shizuku 서버는 차량에 연결하면 종료됩니다

USB를 연결하거나 분리하면 ADB가 다시 시작되면서 Shizuku도 종료됩니다. Shizuku를 다시 시작하면 ScreenOnAuto가 알아서 다시 연결됩니다. 원인과 Shizuku-Next로 자동 재시작하는 방법은 설정 가이드의 [**특권 기능 → 연결**](/docs/ko/settings/#root_status)을 참고하세요.

#### 화면을 다시 켜려면

[**휴대전화 화면 끄기**](/docs/ko/settings/#root_screen_off)를 켜 두면 터치스크린도 패널과 함께 꺼지므로 휴대전화를 만져도 반응하지 않습니다. 차량 화면의 [**자동 화면 어둡게**](/docs/ko/settings/#map_action_auto_dim) 버튼을 누르세요 — 자동 화면 어둡게를 켜거나
끄면 화면이 깨어납니다(먼저 [**화면 버튼 → 기능 버튼**](/docs/ko/settings/#category_control_buttons)에서 이 버튼을 켜 두어야 하며, 기본값은 꺼짐입니다). 또는 휴대전화의 전원 버튼을 **두 번**
누르세요. 첫 번째 누름이 시스템을 절전 상태로 보내기 때문입니다. 미러링을 중지하거나 Android Auto 연결을 해제해도 화면이 다시 켜집니다.
