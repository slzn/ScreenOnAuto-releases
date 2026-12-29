# <img src="../images/icon_launcher.png" width="36" align="center"> ScreenOnAuto

[English](../README.md) | [繁體中文](README.zh-TW.md) | [Português (Brasil)](README.pt-BR.md) | [Español](README.es.md) | [Deutsch](README.de.md) | [Français](README.fr.md) | [Italiano](README.it.md) | [Türkçe](README.tr.md) | [العربية](README.ar.md) | [한국어](README.ko.md) | [Русский](README.ru.md) | [Bahasa Indonesia](README.id.md) | [日本語](README.ja.md) | [ไทย](README.th.md)

*🌐 [Trang web chính thức](https://screenonauto.lzn.idv.tw/vi/)*

> Phản chiếu màn hình điện thoại Android lên màn hình Android Auto, hỗ trợ điều khiển bằng các nút đa phương tiện.
>
> **Miễn phí. Không có tính năng nào yêu cầu trả thêm tiền.**

<p align="center"><a href="https://youtu.be/C4LEWnwwr-Y"><img src="../images/intro-video/vi-readme.webp" width="640" alt="Phản chiếu màn hình điện thoại lên Android Auto với ScreenOnAuto"><br>▶ Phản chiếu màn hình điện thoại lên Android Auto với ScreenOnAuto (0:48)</a></p>

> [!IMPORTANT]
> **Cách cài đặt:**
> - **Khuyên dùng — Google Play**, trên mọi phiên bản Android: đăng ký vào một lượt (mở mỗi nửa giờ), rồi cài đặt trong vòng 25 phút (ứng dụng **không tìm thấy được** bằng tìm kiếm trên Cửa hàng Play). Android Auto chấp nhận ứng dụng mà không cần thiết lập thêm. [Đăng ký →](https://screenonauto.lzn.idv.tw/join/?lang=vi)
> - **Android 13 trở xuống** — bạn cũng có thể cài APK bằng KingInstaller ([các bước bên dưới](#cách-khác--android-13-trở-xuống-cài-bằng-kinginstaller)).
> - **Bạn có bộ chuyển AAWireless?** — bạn cũng có thể cài APK trực tiếp, trên mọi phiên bản Android ([các bước bên dưới](#cách-khác--dùng-bộ-chuyển-aawireless)).

## Tính năng

- **Phản chiếu màn hình** — Ghi lại và phản chiếu màn hình điện thoại lên màn hình xe Android Auto theo thời gian thực
- **Proxy phiên đa phương tiện** — Điều khiển bất kỳ ứng dụng đa phương tiện nào trên điện thoại từ giao diện đa phương tiện gốc của Android Auto
- **Tự động làm tối** — Tự động giảm độ sáng màn hình điện thoại khi không hoạt động trong lúc phản chiếu (sau 15/30/60/120 giây)
- **Làm tối ban đêm** — Làm tối hình phản chiếu trên màn hình xe vào ban đêm, theo chế độ ngày/đêm của xe (hoặc luôn luôn), có thể chỉnh mức độ và tùy chọn nút bật/tắt trên màn hình. Bật trong cài đặt Nâng cao; với phản chiếu “ScreenOnAuto”, màn hình điện thoại cũng tối theo, trừ khi đã bật tự vẽ hình phản chiếu
- **Tự động bắt đầu** — Tự động bắt đầu phản chiếu khi bạn mở ScreenOnAuto hoặc ScreenOnAuto (Legacy) trên màn hình xe
- **Điều khiển từ bên ngoài** — Bắt đầu, dừng hoặc bật/tắt phản chiếu bằng một intent, từ ứng dụng tự động hóa, lối tắt trên màn hình chính hoặc ADB — xem [Điều khiển phản chiếu từ ứng dụng khác](https://github.com/slzn/ScreenOnAuto-releases/wiki/Điều-khiển-phản-chiếu-từ-ứng-dụng-khác)
- **Ngăn màn hình tắt** — Ngăn màn hình điện thoại vào chế độ ngủ trong khi phản chiếu
- **Dừng khi ngắt kết nối** — Tự động dừng phản chiếu khi Android Auto ngắt kết nối
- **Tự động mở ứng dụng** — Tự động mở một ứng dụng đã chọn trên điện thoại khi phản chiếu bắt đầu và Android Auto đang kết nối
- **Chỉ phản chiếu ứng dụng này** *(Android 15+)* — Chỉ gửi lên xe ứng dụng tự động mở thay vì toàn bộ màn hình, phần còn lại của điện thoại vẫn được giữ riêng tư. Cần quyền Ghi màn hình được [cấp trước qua ADB](https://github.com/slzn/ScreenOnAuto-releases/wiki/Cấp-quyền-phản-chiếu-qua-ADB); màn hình xe sẽ trống khi bạn rời khỏi ứng dụng đó
- **Khóa hướng xoay** — Khóa điện thoại ở hướng ngang (theo cả hai chiều) hoặc dọc trong khi phản chiếu, hoặc theo hình dạng màn hình xe; tự động bật khi kết nối, kèm nút bật/tắt trên màn hình
- **Lối tắt khởi chạy** — Thêm tối đa 4 nút mở nhanh ứng dụng vào màn hình phản chiếu Android Auto; nhấn giữ một nút để đổi chữ hiển thị trên xe
- **Nút trên màn hình** — Hiện hoặc ẩn từng nút trên màn hình phản chiếu ở trang Nút trên màn hình: Khóa hướng xoay, Tự động làm tối, Làm tối ban đêm, và Quay lại / Màn hình chính / Ứng dụng gần đây của điện thoại (tối đa 4 nút cùng lúc)
- **Vị trí nút** — Trên phản chiếu Legacy, căn các nút sang trái, giữ chúng tránh thanh điều hướng của điện thoại, hoặc đặt khoảng cách của chúng tới các mép (cả thanh lối tắt) để không che các nút điều khiển riêng của màn hình xe
- **Điều chỉnh phản chiếu** — Cắt bớt chiều rộng/chiều cao phản chiếu trong cài đặt Nâng cao cho những màn hình xe bị cắt mép; tùy chọn **Tự vẽ hình phản chiếu** ở đó còn giúp tránh méo hình khi chia đôi màn hình
- **Cắt hình phản chiếu** — Cắt bỏ các cạnh của hình điện thoại, như thanh trạng thái hoặc khoảng trống quanh cửa sổ dạng tự do, rồi phóng to phần còn lại; kéo khung trên bản xem trước hoặc đặt từng cạnh theo pixel; kết quả cũng có thể lấp đầy màn hình xe mà không có dải đen. Cần Tự vẽ hình phản chiếu
- **Phản chiếu lên cụm đồng hồ** — Hiển thị điện thoại cả trên màn hình phía sau vô lăng, với phần cắt riêng, trên những xe cung cấp cho Android Auto một màn hình cụm đồng hồ. Cần Tự vẽ hình phản chiếu
- **Chuyển tiếp cảm ứng** *(Thử nghiệm)* — Chạm, cuộn, vuốt nhanh và chụm để thu phóng trên màn hình Android Auto để điều khiển điện thoại

## Tính năng đặc quyền

Tùy chọn — cần [Shizuku](https://shizuku.rikka.app/) (khuyên dùng [Shizuku-Next](https://github.com/rushiranpise/Shizuku-Next)) hoặc Root. Nếu không có, mọi tính năng khác vẫn hoạt động y như cũ.

| Tính năng | Công dụng |
|---|---|
| **Tắt màn hình điện thoại** | Tắt hẳn màn hình điện thoại khi Tự động làm tối kích hoạt, trong khi xe vẫn hiển thị hình phản chiếu — tiết kiệm pin và không để điện thoại chiếu sáng trong xe vào ban đêm |
| **Chèn chạm thật** | Chuyển tiếp chuyển động ngón tay thật của bạn thay vì cử chỉ tổng hợp, nhờ đó **nhấn giữ, kéo và đa điểm chạm** hoạt động trên phản chiếu Legacy |
| **Khớp màn hình điện thoại với xe** | Đổi màn hình điện thoại sang cùng tỉ lệ khung hình với màn hình xe trong khi phản chiếu, nên viền đen và hiện tượng méo hình khi chia đôi màn hình được loại bỏ từ gốc — màn hình xe được đo tự động |

Cũng với Shizuku hoặc root:

- **Không hỏi khi bắt đầu phản chiếu** *(Android 10+)* — Luôn bỏ qua hộp thoại ghi màn hình của hệ thống, không cần máy tính
- **Nút điều hướng của điện thoại** — Quay lại / Màn hình chính / Ứng dụng gần đây mà không cần bật Dịch vụ hỗ trợ tiếp cận; bật các nút trong **Nút trên màn hình → Nút chức năng**
- **Theo chế độ ngày/đêm của xe** *(Android 10+)* — Trong khi phản chiếu, điện thoại chuyển giữa giao diện sáng và tối cùng với Android Auto
- **Cỡ chữ khi phản chiếu** — Dùng một cỡ chữ khác trên điện thoại trong khi phản chiếu
- **Chế độ điều hướng khi phản chiếu** *(Android 10+)* — Trong khi phản chiếu, chuyển điện thoại sang điều hướng bằng cử chỉ, bằng 2 nút hoặc bằng 3 nút
- **Màn hình chính khi phản chiếu** — Trong khi phản chiếu, chuyển điện thoại sang một trình chạy khác, ví dụ trình chạy giữ nguyên bố cục biểu tượng khi **Khớp màn hình điện thoại với xe** thay đổi hình dạng màn hình

Giao diện, cỡ chữ, chế độ điều hướng và trình chạy gốc của điện thoại sẽ trở lại khi dừng phản chiếu.

Shizuku dừng mỗi khi bạn cắm điện thoại vào xe hoặc rút ra — [Shizuku-Next](https://github.com/rushiranpise/Shizuku-Next) có thể tự khởi động lại nó: xem [Tính năng đặc quyền → Kết nối](https://screenonauto.lzn.idv.tw/docs/vi/settings/#root_status) trong hướng dẫn cài đặt. Màn hình không sáng lại? Xem [Khắc phục sự cố](https://github.com/slzn/ScreenOnAuto-releases/wiki/Cách-sử-dụng#tính-năng-đặc-quyền-shizuku--root).

## Yêu cầu

- Android 7.0 (API 24) trở lên
- Đã cài Android Auto trên điện thoại
- Xe hỗ trợ Android Auto
- *(Tùy chọn)* [Shizuku](https://shizuku.rikka.app/) (khuyên dùng [Shizuku-Next](https://github.com/rushiranpise/Shizuku-Next)) hoặc Root — cho các [Tính năng đặc quyền](#tính-năng-đặc-quyền)

## Cài đặt

### Google Play (khuyên dùng)

Dùng được trên mọi phiên bản Android, và Android Auto chấp nhận ứng dụng mà không cần thiết lập thêm (Android Auto chỉ chạy những ứng dụng được cài từ Cửa hàng Play, và Android 14+ chặn cách cài vòng qua KingInstaller). Đây là chương trình thử nghiệm nội bộ của Google Play — vẫn là ứng dụng đầy đủ giống như trên GitHub, nhưng không tìm thấy được bằng tìm kiếm trên Cửa hàng Play: [**đăng ký trên trang cài đặt**](https://screenonauto.lzn.idv.tw/join/?lang=vi). Cứ 30 phút lại mở một lượt mới, và liên kết cài đặt của bạn xuất hiện vài phút sau khi lượt của bạn đóng đăng ký. Các bước chi tiết: [**Cài đặt qua chương trình thử nghiệm Google Play**](https://github.com/slzn/ScreenOnAuto-releases/wiki/Cài-đặt-qua-chương-trình-thử-nghiệm-Google-Play).

### Cách khác — Android 13 trở xuống: cài bằng KingInstaller

> **Vì sao cần KingInstaller?**  
> Android Auto yêu cầu ứng dụng phải được cài từ Cửa hàng Google Play.
> Cài APK trực tiếp sẽ ghi nguồn cài đặt là trình duyệt hoặc trình quản lý tệp,
> và Android Auto sẽ từ chối ứng dụng đó. KingInstaller cài APK nhưng báo nguồn cài đặt
> là Cửa hàng Google Play.

#### Bước 1 — Cài KingInstaller

1. Vào [KingInstaller Releases](https://github.com/fcaronte/KingInstaller/releases/latest) và tải về `KingInstaller-*.apk` mới nhất
2. Cho phép trình duyệt hoặc trình quản lý tệp **cài ứng dụng không rõ nguồn gốc** — Android sẽ hỏi ở lần đầu bạn mở một tệp APK
3. Mở `KingInstaller-*.apk` và nhấn **Cài đặt**

#### Bước 2 — Cài ScreenOnAuto bằng KingInstaller

1. Tải `ScreenOnAuto-*.apk` mới nhất từ [bản phát hành mới nhất](https://github.com/slzn/ScreenOnAuto-releases/releases/latest)
2. Mở **KingInstaller**, nhấn nút chọn tệp và chọn tệp APK vừa tải
3. Nhấn **Install as king** — KingInstaller sẽ cài ứng dụng như thể nó đến từ Cửa hàng Google Play

### Cách khác — dùng bộ chuyển AAWireless

> **Khi nào dùng cách này:** bạn có bộ chuyển AAWireless và muốn cài APK trực tiếp thay vì qua Google Play — cách này cũng dùng được ở nơi Play không cài được, ví dụ trên GrapheneOS với Google Play chạy trong sandbox. Trên xe thật, Android Auto bỏ qua cài đặt **Nguồn không xác định** của chính nó; chính Developer Mode của bộ chuyển mới làm cài đặt này có hiệu lực, nên **cách này không dùng được nếu không có bộ chuyển**.

1. Tải `ScreenOnAuto-*.apk` mới nhất từ [bản phát hành mới nhất](https://github.com/slzn/ScreenOnAuto-releases/releases/latest) rồi cài đặt — nếu Android hỏi, hãy cho phép trình duyệt hoặc trình quản lý tệp **cài ứng dụng không rõ nguồn gốc**
2. Kết nối điện thoại với xe qua bộ chuyển. Trong ứng dụng **AAWireless**, tắt **Passthrough mode** và bật **Developer Mode**
3. Trong phần cài đặt Android Auto trên điện thoại, mở **Cài đặt cho nhà phát triển**, đặt **Chế độ ứng dụng** thành **Nhà phát triển** và bật **Nguồn không xác định**
   - Không thấy Cài đặt cho nhà phát triển? Nhấn **Thông tin về phiên bản và quyền** 10 lần, rồi mở menu ⋮
4. Khởi động lại điện thoại

## Kiểm tra trong Android Auto

Bước này áp dụng **dù bạn cài bằng cách nào** — KingInstaller, Google Play *hay* cách dùng AAWireless.

Trên điện thoại, vào **Cài đặt → Thiết bị đã kết nối → Android Auto → Tùy chỉnh trình chạy**.
Bạn sẽ thấy **hai** mục ScreenOnAuto sau:

| Biểu tượng | Tên | Chức năng |
|---|---|---|
| <img src="../images/icon_launcher.png" width="48"> | **ScreenOnAuto** | Phản chiếu toàn màn hình điện thoại — thay thế vùng bản đồ để hiển thị toàn màn hình |
| <img src="../images/icon_legacy.png" width="48"> | **ScreenOnAuto (Legacy)** | Phản chiếu màn hình điện thoại theo cách chiếu Legacy — có thể hiển thị bên cạnh bản đồ |

Android Auto phiên bản cũ còn có mục thứ ba, **Trình điều khiển đa phương tiện ScreenOnAuto**. Không thấy mục này là bình thường — điều khiển đa phương tiện vẫn hoạt động.
Nếu thiếu một trong **hai** mục ở trên, hãy cài lại — bằng KingInstaller nếu cài APK, hoặc đợi Google Play cài xong — rồi mở lại Android Auto. Nếu dùng cách AAWireless, hãy kiểm tra Developer Mode và Nguồn không xác định vẫn đang bật.

Sẵn sàng rồi? Xem **[Cách sử dụng](https://github.com/slzn/ScreenOnAuto-releases/wiki/Cách-sử-dụng)** để bắt đầu phản chiếu trên xe. Xem **[Giải thích các cài đặt](https://screenonauto.lzn.idv.tw/docs/vi/settings/)** để biết từng cài đặt làm gì.

## Quyền

| Quyền | Cần cho |
|---|---|
| Ghi màn hình (MediaProjection) | Phản chiếu màn hình |
| Quyền truy cập thông báo | Proxy phiên đa phương tiện |
| Hiển thị trên các ứng dụng khác | Tự động làm tối, Khóa hướng xoay & Làm tối ban đêm |
| Sửa đổi các tùy chọn cài đặt hệ thống | Khóa hướng xoay trên Android 16 trở lên ở chế độ máy tính bảng |
| Dịch vụ hỗ trợ tiếp cận | Chuyển tiếp cảm ứng & các nút Quay lại / Màn hình chính / Ứng dụng gần đây (không cần khi dùng tính năng đặc quyền) |

> **Mẹo:** Để hộp thoại xin quyền Ghi màn hình không hiện ra mỗi lần mở, bạn có thể cấp trước quyền này qua ADB — xem [Cấp quyền phản chiếu qua ADB](https://github.com/slzn/ScreenOnAuto-releases/wiki/Cấp-quyền-phản-chiếu-qua-ADB). Đây cũng là điều kiện để dùng **Chỉ phản chiếu ứng dụng này**. Nếu có Shizuku hoặc root, công tắc [**Không hỏi khi bắt đầu phản chiếu**](https://screenonauto.lzn.idv.tw/docs/vi/settings/#root_skip_consent) có tác dụng tương tự mà không cần máy tính.

## Quyền riêng tư

- **ScreenOnAuto không có quyền truy cập Internet**, nên không thể gửi bất cứ thứ gì ra khỏi điện thoại của bạn. Hình phản chiếu, thao tác chạm và thông tin đa phương tiện chỉ đi giữa điện thoại và xe, qua kết nối Android Auto.
- Không quảng cáo, không phân tích, không cần tài khoản.
- Quyền truy cập thông báo chỉ dùng để đọc nội dung đang phát (phiên đa phương tiện), không đọc thông báo của bạn. Dịch vụ hỗ trợ tiếp cận chỉ gửi thao tác chạm và các thao tác Quay lại / Màn hình chính / Ứng dụng gần đây; dịch vụ này không đọc nội dung trên màn hình.
- [Trang cài đặt](https://screenonauto.lzn.idv.tw/join/?lang=vi) chỉ dùng địa chỉ email của Tài khoản Google, để thêm bạn vào danh sách người thử nghiệm Play của lượt đó. Danh sách bị xóa khi khung giờ cài đặt của lượt kết thúc.

Chi tiết đầy đủ: [Chính sách quyền riêng tư](https://screenonauto.lzn.idv.tw/docs/vi/privacy-policy/)

## Hạn chế đã biết

- **Màn hình điện thoại phải luôn bật trong khi phản chiếu** — hình phản chiếu chính là những gì đang hiện trên màn hình điện thoại. Dùng **Ngăn màn hình tắt** để giữ màn hình sáng và **Tự động làm tối** để tiết kiệm pin; với Shizuku hoặc Root, Tắt màn hình điện thoại sẽ gỡ bỏ hạn chế này.
- **Không thể phản chiếu nội dung được bảo vệ bằng DRM** — các ứng dụng như Netflix hay Disney+ sẽ hiện màn hình đen trong hình phản chiếu. Đây là giới hạn của nền tảng Android mà ứng dụng không thể vượt qua.
- **Google Maps của Android Auto có thể bị đen khi đang phản chiếu (Android 15+)** — trong lúc có ứng dụng ghi màn hình, Android sẽ ẩn những ứng dụng mà nó cho là nhạy cảm, và Google Maps có thể nằm trong danh sách đó. Để khắc phục, hãy bật **Tùy chọn cho nhà phát triển → Tắt tính năng bảo vệ khi chia sẻ màn hình**; khi đó Android cũng sẽ không ẩn các thông báo chứa mã dùng một lần trong lúc bạn chia sẻ màn hình nữa. Cài đặt có hiệu lực từ lần bắt đầu phản chiếu tiếp theo; xem [Cách sử dụng](https://github.com/slzn/ScreenOnAuto-releases/wiki/Cách-sử-dụng#google-maps-của-android-auto-bị-đen-khi-đang-phản-chiếu) để biết đầy đủ các bước.
- **Thanh điều hướng Android Auto** trên màn hình xe do chính Android Auto vẽ ra và không thể ẩn đi.

## Tuyên bố miễn trừ

Luôn tập trung nhìn đường — không thao tác ứng dụng này khi đang lái xe.

Dự án này không liên kết với, không được Google xác nhận hay tài trợ. Android Auto là nhãn hiệu của Google LLC.

ScreenOnAuto được cung cấp nguyên trạng, không kèm bảo đảm, và bạn tự chịu rủi ro khi sử dụng. Xem [Điều khoản sử dụng](https://screenonauto.lzn.idv.tw/docs/vi/terms-of-use/).

## Giúp dịch

Văn bản của ứng dụng được dịch trên [Crowdin](https://crowdin.com/project/screenonauto) — nếu bản dịch ngôn ngữ của bạn chưa đúng, hãy đăng nhập ở đó và đề xuất cách diễn đạt tốt hơn, không cần Git. Rất hoan nghênh cả việc sửa qua pull request vào [`app-strings/`](../app-strings/). Xem [cách dịch](../app-strings/README.md).

## Lời cảm ơn đặc biệt

- **Jurek Harla** — thiết kế lại biểu tượng ScreenOnAuto, ScreenOnAuto (Legacy) và Trình điều khiển đa phương tiện để vừa với hình dạng biểu tượng tròn của Android (v1.9.2).

## Ủng hộ

Nếu thấy ứng dụng hữu ích, bạn có thể ủng hộ hoặc mời tôi một ly trà sữa 🧋

[![Donate via PayPal](https://img.shields.io/badge/Donate-PayPal-blue?logo=paypal)](https://paypal.me/slzn0124)
[![Buy me a bubble tea](https://img.shields.io/badge/Buy%20me%20a%20bubble%20tea-🧋-orange)](https://www.paypal.com/ncp/payment/NSZL98LMSGYWE)
