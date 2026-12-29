# <img src="../images/icon_launcher.png" width="36" align="center"> ScreenOnAuto

[English](../README.md) | [繁體中文](README.zh-TW.md) | [Português (Brasil)](README.pt-BR.md) | [Deutsch](README.de.md) | [Français](README.fr.md) | [Italiano](README.it.md) | [Türkçe](README.tr.md) | [العربية](README.ar.md) | [한국어](README.ko.md) | [Русский](README.ru.md) | [Tiếng Việt](README.vi.md) | [Bahasa Indonesia](README.id.md) | [日本語](README.ja.md) | [ไทย](README.th.md)

*🌐 [Sitio web oficial](https://screenonauto.lzn.idv.tw/es/)*

> Duplica la pantalla de tu teléfono Android en la pantalla de Android Auto, con soporte para controles de medios.
>
> **Gratuito. Ninguna función requiere pago adicional.**

<p align="center"><a href="https://youtu.be/C4LEWnwwr-Y"><img src="../images/intro-video/es-readme.webp" width="640" alt="Duplica la pantalla del teléfono en Android Auto con ScreenOnAuto"><br>▶ Duplica la pantalla del teléfono en Android Auto con ScreenOnAuto (0:48)</a></p>

> [!IMPORTANT]
> **Cómo instalar:**
> - **Recomendado — Google Play**, en cualquier versión de Android: inscríbete en una ronda cada media hora e instala en un plazo de 25 minutos (la app **no aparece en las búsquedas** de Play Store). Android Auto la acepta sin ninguna configuración adicional. [Inscribirse →](https://screenonauto.lzn.idv.tw/join/?lang=es)
> - **Android 13 o inferior** — también puedes instalar el APK con KingInstaller ([pasos abajo](#alternativa--android-13-o-inferior-sideload-con-kinginstaller)).
> - **¿Tienes un adaptador AAWireless?** — también puedes instalar el APK directamente, en cualquier versión de Android ([pasos abajo](#alternativa--con-un-adaptador-aawireless)).

## Funciones

- **Duplicación de pantalla** — Captura y duplica la pantalla del teléfono en la unidad principal de Android Auto en tiempo real
- **Proxy de sesión de medios** — Controla cualquier app de medios del teléfono desde la interfaz de medios nativa de Android Auto
- **Atenuación automática** — Atenúa automáticamente el brillo del teléfono durante la duplicación inactiva (retardo de 15/30/60/120 s)
- **Atenuación nocturna** — Oscurece la duplicación en la pantalla del coche por la noche, siguiendo el modo día/noche del coche (o siempre), con intensidad ajustable y un botón opcional en pantalla. Se activa en los ajustes avanzados; en la duplicación «ScreenOnAuto» también se oscurece la pantalla del teléfono, salvo que esté activada la duplicación dibujada por la app
- **Inicio automático** — Comienza a duplicar automáticamente cuando abres ScreenOnAuto o ScreenOnAuto (Legacy) en la pantalla del coche
- **Control Externo** — Inicia, detén o alterna la duplicación con un intent, desde una app de automatización, un acceso directo o ADB — [Controlar la Duplicación desde Otra App](https://github.com/slzn/ScreenOnAuto-releases/wiki/Controlar-la-Duplicación-desde-Otra-App)
- **Evitar suspensión** — Evita que la pantalla del teléfono se apague durante la duplicación
- **Detener al desconectar** — Detiene la duplicación automáticamente cuando Android Auto se desconecta
- **Lanzar app automáticamente** — Abre automáticamente una app elegida en el teléfono cuando empieza la duplicación con Android Auto conectado
- **Duplicar solo esta app** *(Android 15+)* — Envía al coche solo la app de inicio automático en lugar de toda la pantalla, manteniendo privado el resto del teléfono. Necesita el permiso de Captura de pantalla [concedido previamente por ADB](https://github.com/slzn/ScreenOnAuto-releases/wiki/Conceder-Permiso-de-Duplicación-por-ADB); la pantalla del coche queda en blanco mientras estás fuera de esa app
- **Bloquear orientación** — Bloquea el teléfono en horizontal (en cualquier sentido) o vertical durante la duplicación, o se adapta a la forma de la pantalla del coche; se activa al conectar, con botón en pantalla
- **Atajos de apps** — Añade hasta 4 botones de acceso rápido a apps en la pantalla de duplicación de Android Auto; mantén pulsado uno para cambiar el texto que se muestra en el coche
- **Botones en pantalla** — Muestra u oculta individualmente los botones de la pantalla de duplicación en la página Botones en pantalla: Bloquear orientación, Atenuación automática, Atenuación nocturna y Atrás / Inicio / Apps recientes del teléfono (hasta 4 a la vez)
- **Posición de los botones** — En la duplicación Legacy, alinea los botones a la izquierda, apártalos de la barra de navegación del teléfono o define su distancia a los bordes (también la barra de atajos) para no tapar los controles propios de la pantalla del coche
- **Ajuste de la duplicación** — Recorta el ancho/alto de la duplicación en los ajustes avanzados para unidades que cortan los bordes; allí, la **Duplicación dibujada por la app** también evita la distorsión en la vista dividida
- **Recortar la duplicación** — Recorta los bordes de la imagen del teléfono, como la barra de estado o el espacio alrededor de una ventana flotante, y amplía el resto; arrastra el marco en la vista previa o indica cada borde en píxeles; el resultado también puede llenar la pantalla del coche sin franjas negras. Necesita la Duplicación dibujada por la app
- **Duplicación en el cuadro de instrumentos** — Muestra el teléfono también en la pantalla detrás del volante, con su propio recorte, en coches que ofrecen a Android Auto una pantalla en el cuadro. Necesita la Duplicación dibujada por la app
- **Reenvío táctil** *(experimental)* — Toca, desplaza, desliza y pellizca para hacer zoom en la pantalla de Android Auto para controlar el teléfono

## Funciones con privilegios

Opcional — requiere [Shizuku](https://shizuku.rikka.app/) (recomendado: [Shizuku-Next](https://github.com/rushiranpise/Shizuku-Next)) o root. Sin ellos, todo lo demás funciona exactamente igual.

| Función | Qué hace |
|---|---|
| **Apagar la pantalla del teléfono** | Apaga el panel del teléfono cuando se activa la Atenuación automática, mientras el coche sigue mostrando la duplicación — ahorra batería y evita que el teléfono ilumine el habitáculo de noche |
| **Inyección táctil real** | Reenvía los movimientos reales de tu dedo en lugar de gestos sintetizados, así que **mantener pulsado, arrastrar y multitáctil** funcionan en la duplicación Legacy |
| **Ajustar la pantalla del teléfono a la del coche** | Remodela la pantalla del teléfono a la relación de aspecto de la unidad del coche durante la duplicación, eliminando de raíz las barras negras y la distorsión en pantalla dividida — la pantalla del coche se mide automáticamente |

También con Shizuku o root:

- **No preguntar al iniciar la duplicación** *(Android 10+)* — Omite cada vez el aviso de captura de pantalla del sistema, sin necesidad de ordenador
- **Botones de navegación del teléfono** — Atrás / Inicio / Apps recientes sin ningún Servicio de accesibilidad activado; actívalos en **Botones en pantalla → Botones de función**
- **Seguir el modo día/noche del coche** *(Android 10+)* — Cambia el teléfono entre tema claro y oscuro junto con Android Auto durante la duplicación
- **Tamaño de fuente durante la duplicación** — Usa otro tamaño de fuente en el teléfono durante la duplicación
- **Modo de navegación durante la duplicación** *(Android 10+)* — Cambia el teléfono a navegación por gestos, con 2 botones o con 3 botones durante la duplicación
- **Pantalla de inicio durante la duplicación** — Cambia el teléfono a otro launcher durante la duplicación, por ejemplo uno que mantiene la disposición de los iconos cuando **Ajustar la pantalla del teléfono a la del coche** cambia la forma de la pantalla

El tema, el tamaño de fuente, el modo de navegación y el launcher propios del teléfono vuelven cuando termina la duplicación.

Shizuku se detiene cada vez que conectas o desconectas el teléfono del coche; [Shizuku-Next](https://github.com/rushiranpise/Shizuku-Next) puede volver a iniciarlo solo: consulta [Funciones con privilegios → Conexión](https://screenonauto.lzn.idv.tw/docs/es/settings/#root_status) en la guía de ajustes. ¿La pantalla no se despierta? Consulta [Solución de problemas](https://github.com/slzn/ScreenOnAuto-releases/wiki/Cómo-Usar#funciones-con-privilegios-shizuku--root).

## Requisitos

- Android 7.0 (API 24) o superior
- Android Auto instalado en el teléfono
- Un vehículo compatible con Android Auto
- *(Opcional)* [Shizuku](https://shizuku.rikka.app/) (recomendado: [Shizuku-Next](https://github.com/rushiranpise/Shizuku-Next)) o root — para las [Funciones con privilegios](#funciones-con-privilegios)

## Instalación

### Google Play (recomendado)

Funciona en cualquier versión de Android, y Android Auto la acepta sin ninguna configuración adicional (Android Auto solo ejecuta apps instaladas desde Play Store, y Android 14+ bloquea el método de KingInstaller). Son las pruebas internas de Google Play: la misma app completa que en GitHub, pero no aparece en las búsquedas de Play Store: [**inscríbete en la página de instalación**](https://screenonauto.lzn.idv.tw/join/?lang=es). Cada 30 minutos se abre una nueva ronda y tu enlace de instalación aparece unos minutos después de que se cierren las inscripciones de tu ronda. Pasos completos: [**Instalar mediante el programa de pruebas de Google Play**](https://github.com/slzn/ScreenOnAuto-releases/wiki/Instalar-mediante-el-programa-de-pruebas-de-Google-Play).

### Alternativa — Android 13 o inferior: sideload con KingInstaller

> **¿Por qué KingInstaller?**  
> Android Auto exige que las apps se instalen desde Google Play Store.
> Instalar el APK directamente registra tu navegador o gestor de archivos como origen
> de la instalación, y Android Auto lo rechaza. KingInstaller instala APKs indicando
> Google Play Store como origen de la instalación.

#### Paso 1 — Instala KingInstaller

1. Ve a [KingInstaller Releases](https://github.com/fcaronte/KingInstaller/releases/latest) y descarga el `KingInstaller-*.apk` más reciente
2. Permite que el navegador o el gestor de archivos **instale apps desconocidas** — Android lo pregunta la primera vez que abres un APK
3. Abre `KingInstaller-*.apk` y pulsa **Instalar**

#### Paso 2 — Instala ScreenOnAuto con KingInstaller

1. Descarga el `ScreenOnAuto-*.apk` más reciente desde la [última versión](https://github.com/slzn/ScreenOnAuto-releases/releases/latest)
2. Abre **KingInstaller**, pulsa el botón para elegir un archivo y selecciona el APK descargado
3. Pulsa **Instalar como king** — KingInstaller lo instalará como si viniera de Google Play Store

### Alternativa — con un adaptador AAWireless

> **Cuándo usarla:** tienes un adaptador AAWireless y prefieres instalar el APK directamente en lugar de pasar por Google Play — también funciona donde Play no puede instalar, como en GrapheneOS con Google Play en sandbox. En un coche real, Android Auto ignora su propio ajuste **Fuentes desconocidas**; es el Developer Mode del adaptador lo que hace que surta efecto, así que **esta vía no funciona sin el adaptador**.

1. Descarga el `ScreenOnAuto-*.apk` más reciente desde la [última versión](https://github.com/slzn/ScreenOnAuto-releases/releases/latest) e instálalo — si Android lo pregunta, permite que el navegador o el gestor de archivos **instale apps desconocidas**
2. Conecta el teléfono al coche a través del adaptador. En la app **AAWireless**, desactiva **Passthrough mode** y activa **Developer Mode**
3. En los ajustes de Android Auto del teléfono, abre **Configuración para desarrolladores**, cambia **Modo de aplicación** a **Desarrollador** y activa **Fuentes desconocidas**
   - ¿No ves Configuración para desarrolladores? Toca **Información de versión y permisos** 10 veces y luego abre el menú ⋮
4. Reinicia el teléfono

## Verificar en Android Auto

Esto aplica **sin importar cómo instalaste** — sideload con KingInstaller, Google Play *o* la vía AAWireless.

En el teléfono, ve a **Ajustes → Dispositivos conectados → Android Auto → Personalizar menú de aplicaciones**.
Deberías ver estas **dos** entradas de ScreenOnAuto:

| Icono | Nombre | Función |
|---|---|---|
| <img src="../images/icon_launcher.png" width="48"> | **ScreenOnAuto** | Duplica la pantalla del teléfono a pantalla completa — sustituye el área del mapa |
| <img src="../images/icon_legacy.png" width="48"> | **ScreenOnAuto (Legacy)** | Duplica la pantalla del teléfono por la vía de proyección Legacy — puede mostrarse junto al mapa |

Las versiones anteriores de Android Auto también muestran una tercera entrada, **ScreenOnAuto Controlador multimedia**. Si no la ves, es normal — el control multimedia funciona igual.
Si falta cualquiera de las **dos** entradas anteriores, reinstala — con KingInstaller si fue sideload, o deja que termine la instalación de Play — y vuelve a abrir Android Auto. Si usaste la vía AAWireless, comprueba que Developer Mode y Fuentes desconocidas sigan activados.

¿Todo listo? Consulta **[Cómo Usar](https://github.com/slzn/ScreenOnAuto-releases/wiki/Cómo-Usar)** para iniciar la duplicación en el coche. Cada ajuste se explica en la **[Guía de ajustes](https://screenonauto.lzn.idv.tw/docs/es/settings/)**.

## Permisos

| Permiso | Necesario para |
|---|---|
| Captura de pantalla (MediaProjection) | Duplicación de pantalla |
| Acceso a notificaciones | Proxy de sesión de medios |
| Mostrar sobre otras apps | Atenuación automática, Bloquear orientación y Atenuación nocturna |
| Modificar ajustes del sistema | Bloquear orientación en Android 16 y posteriores en modo tablet |
| Servicio de accesibilidad | Reenvío táctil y botones Atrás / Inicio / Recientes (no hace falta con las funciones privilegiadas) |

> **Consejo:** para evitar el diálogo de permiso de captura de pantalla en cada inicio, puedes concederlo una sola vez vía ADB — consulta [Conceder Permiso de Duplicación por ADB](https://github.com/slzn/ScreenOnAuto-releases/wiki/Conceder-Permiso-de-Duplicación-por-ADB). Esto es también lo que habilita **Duplicar solo esta app**. Con Shizuku o root, el interruptor [**No preguntar al iniciar la duplicación**](https://screenonauto.lzn.idv.tw/docs/es/settings/#root_skip_consent) hace lo mismo sin ordenador.

## Privacidad

- **ScreenOnAuto no tiene permiso de acceso a internet**, así que no puede enviar nada fuera de tu teléfono. La pantalla duplicada, los toques y la información multimedia viajan solo entre el teléfono y el coche, a través de la conexión de Android Auto.
- Sin anuncios, sin analíticas y sin cuenta.
- El Acceso a notificaciones se usa solo para leer lo que se está reproduciendo (sesiones multimedia), no tus notificaciones. El Servicio de accesibilidad solo envía toques y las acciones Atrás / Inicio / Recientes; no lee lo que hay en la pantalla.
- La [página de instalación](https://screenonauto.lzn.idv.tw/join/?lang=es) usa solo la dirección de correo de tu cuenta de Google, para añadirte a la lista de testers de Play de esa ronda. La lista se borra cuando termina la ventana de instalación de la ronda.

Todos los detalles: [Política de privacidad](https://screenonauto.lzn.idv.tw/docs/es/privacy-policy/)

## Limitaciones conocidas

- **La pantalla del teléfono debe permanecer encendida durante la duplicación** — la duplicación muestra lo que hay en la pantalla del teléfono. Usa **Evitar suspensión** para mantenerla activa y **Atenuación automática** para ahorrar batería; con Shizuku o root, Apagar la pantalla del teléfono elimina esta limitación.
- **El contenido protegido por DRM no se puede duplicar** — apps como Netflix o Disney+ muestran una pantalla negra en la duplicación. Es una restricción de la plataforma Android que la app no puede evitar.
- **El Google Maps de Android Auto puede ponerse negro durante la duplicación (Android 15+)** — mientras alguna app captura la pantalla, Android oculta las apps que considera sensibles, y Google Maps puede entrar en esa lista. Para solucionarlo, activa **Opciones de desarrollador → Inhabilitar protecciones de pantalla compartida**; así Android tampoco ocultará las notificaciones con códigos de un solo uso mientras compartes la pantalla. El ajuste se aplica la próxima vez que inicies la duplicación; consulta [Cómo Usar](https://github.com/slzn/ScreenOnAuto-releases/wiki/Cómo-Usar#el-google-maps-de-android-auto-se-pone-negro-durante-la-duplicación) para ver todos los pasos.
- La **barra de navegación de Android Auto** en la pantalla del coche la dibuja el propio Android Auto y no se puede ocultar.

## Aviso legal

Mantén siempre la vista en la carretera — no uses esta app mientras conduces.

Este proyecto no está afiliado, respaldado ni patrocinado por Google. Android Auto es una marca de Google LLC.

ScreenOnAuto se ofrece tal cual, sin garantía, y lo usas bajo tu propia responsabilidad. Consulta las [Condiciones de uso](https://screenonauto.lzn.idv.tw/docs/es/terms-of-use/).

## Ayuda a traducir

Los textos de la app se traducen en [Crowdin](https://crowdin.com/project/screenonauto): si una traducción suena mal en tu idioma, inicia sesión allí y sugiere una redacción mejor, sin necesidad de Git. También son bienvenidas las correcciones como pull request sobre [`app-strings/`](../app-strings/). Consulta [cómo traducir](../app-strings/README.md).

## Agradecimientos especiales

- **Jurek Harla** — rediseñó los iconos de ScreenOnAuto, ScreenOnAuto (Legacy) y Controlador multimedia para que encajen en la forma redonda de los iconos de Android (v1.9.2).

## Apoya el proyecto

Si esta app te resulta útil, puedes hacer una donación o invitarme a un bubble tea 🧋

[![Donar vía PayPal](https://img.shields.io/badge/Donate-PayPal-blue?logo=paypal)](https://paypal.me/slzn0124)
[![Invítame a un bubble tea](https://img.shields.io/badge/Buy%20me%20a%20bubble%20tea-🧋-orange)](https://www.paypal.com/ncp/payment/NSZL98LMSGYWE)
