---
title: "Como Usar"
description: "Como iniciar o espelhamento do ScreenOnAuto com o celular conectado: as duas entradas e suas diferenças, e o fluxo de início passo a passo."
lang: pt-BR
slug: how-to-use
permalink: /docs/pt-BR/how-to-use/
date: 2026-07-16
last_modified_at: 2026-12-23
---

# Como Usar


> **ℹ️ Nota**
> **Antes de começar**, confirme que:
> - O ScreenOnAuto está instalado e suas duas entradas, <span class="icon-name"><img src="/images/icon_launcher.png" width="20" align="middle" alt=""> **ScreenOnAuto**</span> e <span class="icon-name"><img src="/images/icon_legacy.png" width="20" align="middle" alt=""> **ScreenOnAuto (Legacy)**</span>, aparecem no launcher do Android Auto.
> - Você já abriu o app uma vez no celular e concedeu as permissões solicitadas.

## As duas entradas de espelhamento

O launcher de apps do Android Auto mostra **duas** entradas de espelhamento: <span class="icon-name"><img src="/images/icon_launcher.png" width="20" align="middle" alt=""> **ScreenOnAuto**</span> e <span class="icon-name"><img src="/images/icon_legacy.png" width="20" align="middle" alt=""> **ScreenOnAuto (Legacy)**</span>. Ambas
espelham a mesma tela do celular — a diferença é *como* o espelhamento aparece na tela
do carro:

![Launcher do Android Auto com as entradas do ScreenOnAuto](/images/how-to-use/aa-launcher.png)

<table class="entry-pair" role="presentation">
<tr>
<td width="50%" valign="top">
<img src="/images/icon_launcher.png" width="32" align="middle" alt=""> <b>ScreenOnAuto</b><br>
<p><img src="/images/how-to-use/nav-fullscreen.png" width="100%" alt="Espelhamento ScreenOnAuto em tela cheia"></p>
Tela cheia — ocupa a área do mapa
</td>
<td width="50%" valign="top">
<img src="/images/icon_legacy.png" width="32" align="middle" alt=""> <b>ScreenOnAuto (Legacy)</b><br>
<p><img src="/images/how-to-use/legacy-split.png" width="100%" alt="ScreenOnAuto (Legacy) lado a lado com o mapa"></p>
Em uma <b>tela de carro grande o suficiente</b> pode ficar <b>lado a lado com o mapa</b> em vista dividida; em telas menores o mapa vai para o fundo e só o espelhamento é mostrado (ele <b>não</b> substitui o mapa)
</td>
</tr>
</table>

Experimente os dois e use o que funcionar melhor na sua central. Ambos mostram o mesmo
espelhamento e você pode alternar a qualquer momento — com o espelhamento já em
execução, abrir a outra entrada o exibe na hora, sem pedir permissão de novo.

> **💡 Dica**
> Se você já abriu o <span class="icon-name"><img src="/images/icon_launcher.png" width="20" align="middle" alt=""> **ScreenOnAuto**</span> (entrada de tela cheia) e agora quer usar o
> <span class="icon-name"><img src="/images/icon_legacy.png" width="20" align="middle" alt=""> **ScreenOnAuto (Legacy)**</span>, abra primeiro o app de mapas (ex.: Google Maps) na tela do
> carro e só então inicie o espelhamento Legacy. Isso devolve ao app de mapas o papel
> de mapa padrão da tela do carro, e as funções de mapa não ficam presas ao
> espelhamento de tela cheia.

## Iniciar o espelhamento

### Com o Início automático ATIVADO (recomendado)

1. No app do celular, ative [**Início automático**](/docs/pt-BR/settings/#auto_start_mirror) (configuração única).
2. Conecte o celular ao carro e toque em uma entrada do ScreenOnAuto
   (<img src="/images/icon_launcher.png" width="24" align="middle" alt="Ícone do ScreenOnAuto"> ou
   <img src="/images/icon_legacy.png" width="24" align="middle" alt="Ícone do ScreenOnAuto (Legacy)">) no launcher do
   Android Auto.
3. O celular mostra automaticamente o diálogo de permissão de captura de tela — pegue o
   celular e toque em **Começar agora** (Start now):

   <img src="/images/how-to-use/capture-dialog.jpg" width="360" alt="Diálogo de permissão de captura de tela no celular">

   Se o celular estava em repouso, a tela acende sozinha. Se ele estiver bloqueado com PIN, padrão ou impressão digital, desbloqueie primeiro; o diálogo aparece em seguida. Se você concedeu a permissão antes pelo ADB, não há diálogo: o espelhamento começa direto, e o carro mostra a tela de bloqueio até você desbloquear o celular.

4. A tela do seu celular aparece na central:

   ![Tela do celular espelhada na central](/images/how-to-use/mirror-active.png)

> **ℹ️ Nota**
> O diálogo de permissão é uma exigência do Android — aparece uma vez a cada início de
> espelhamento, não a cada mudança de tela. Com o *Início automático* desativado, tocar
> na entrada apenas abre a tela de espelhamento; nada é capturado até você mesmo
> iniciar.

### Iniciar manualmente

Se preferir manter o **Início automático** desativado:

1. Abra o ScreenOnAuto no celular, toque em **Iniciar espelhamento** e depois em **Começar agora** (Start now) no diálogo de permissão.
2. Na tela do carro, abra uma das entradas do ScreenOnAuto — o espelhamento já está em
   execução e aparece imediatamente.

(A ordem não importa — você também pode abrir a entrada primeiro e tocar em **Iniciar espelhamento** depois.)

### Pular o diálogo de permissão

Cansado do diálogo aparecer toda vez? Você pode conceder a permissão uma única vez via
ADB — veja [Conceder Permissão de Espelhamento via ADB](/docs/pt-BR/grant-mirror-permission-via-adb/). Ative também [**Iniciar o espelhamento em segundo plano**](/docs/pt-BR/settings/#silent_car_start) e a tela de configurações do ScreenOnAuto também não aparece no celular: você toca na entrada no carro, nada aparece no celular e o espelhamento começa.

Com Shizuku ou root, a opção [**Não perguntar ao iniciar o espelhamento**](/docs/pt-BR/settings/#root_skip_consent) faz o mesmo sem computador.

## Parar o espelhamento

Qualquer uma destas opções funciona:

- **Desconectar do carro** — o espelhamento para automaticamente (configuração padrão
  [*Parar ao desconectar*](/docs/pt-BR/settings/#stop_on_disconnect)).
- Tocar em **Parar espelhamento** na notificação persistente do celular.
- Tocar em **Parar espelhamento** no app.

## Guia de configurações

O que cada configuração faz, quando ativá-la e quais são seus limites está explicado no [Guia de configurações](/docs/pt-BR/settings/), ao lado de uma réplica da tela de configurações que você pode usar.

## Solução de problemas

### Espelhamento e imagem

#### A entrada abre mas fica em branco

O espelhamento ainda não começou; verifique se há um diálogo de permissão no celular, ou
inicie com **Iniciar espelhamento** no app.

#### Barras pretas ao redor da imagem

As telas do celular e do carro têm proporções diferentes. Use o botão [**Travar orientação**](/docs/pt-BR/settings/#map_action_force_landscape)
na tela de espelhamento (ou [**Travar orientação ao conectar**](/docs/pt-BR/settings/#force_landscape) nas configurações). Para
preencher exatamente a área útil do carro, ative [**Ajustar a tela do telefone à do carro**](/docs/pt-BR/settings/#root_display_override)
nos Recursos privilegiados (Shizuku ou root). [**Ajustar largura do espelhamento, Ajustar altura do espelhamento**](/docs/pt-BR/settings/#vd_gap) também podem ampliar a imagem por cima das faixas, cortando um pouco da borda; o Guia de configurações mostra como, com diagramas.

Se as barras apareceram depois de cortar a imagem, abra [**Cortar o espelhamento**](/docs/pt-BR/settings/#mirror_crop) e ative **Manter o corte no formato da tela do carro** ou, com Shizuku ou root, **Preencher a tela do carro**.

#### A imagem fica esticada ou distorcida depois que o layout muda

Isso acontece quando a área visível cresce ou encolhe na vista dividida. Girar o celular
para a tela alternar entre retrato e paisagem faz a imagem voltar ao normal (se **Travar orientação** estiver ativo, libere-o antes pelo botão na tela). Duas
configurações também podem resolver:

- Ative [**Configurações → Avançado → Tamanho fixo do espelhamento**](/docs/pt-BR/settings/#nav_fixed_size). O espelhamento
  mantém o tamanho em vez de distorcer (parte dele pode ficar oculta). Vale só para a entrada de tela cheia <span class="icon-name"><img src="/images/icon_launcher.png" width="20" align="middle" alt=""> **ScreenOnAuto**</span>.
- Ative [**Configurações → Avançado → Espelhamento desenhado pelo app**](/docs/pt-BR/settings/#self_draw). O
  app passa a desenhar a imagem do espelhamento em vez de deixar o sistema
  redimensioná-la, então ela não distorce mais na vista dividida. Consome um pouco
  mais de bateria e passa a valer no próximo início do espelhamento. [**Ajustar a tela do telefone à do carro**](/docs/pt-BR/settings/#root_display_override) (Recursos privilegiados) resolve o mesmo problema de outro jeito, e os dois podem ficar ativos juntos.

#### Barras brancas ao lado da imagem no modo diurno

Na entrada **ScreenOnAuto**, o espaço que a imagem não preenche mostra o fundo do próprio Android Auto, que é claro no modo diurno. Ative [**Espelhamento desenhado pelo app**](/docs/pt-BR/settings/#self_draw) e as barras ficam pretas a partir do próximo início do espelhamento.

#### Um app mostra uma barra preta na lateral em paisagem

Se os outros apps preenchem a tela, a barra costuma ser o recorte da câmera do celular: o Android mantém essa faixa preta nos apps que não desenham nela. Em celulares Samsung, abra a opção de recorte da câmera em **Configurações → Visor** e defina esse app como tela cheia.

#### O som fica atrasado em relação à imagem

Ative [**Espelhamento desenhado pelo app**](/docs/pt-BR/settings/#self_draw) e depois atrase a imagem com [**Atraso de vídeo**](/docs/pt-BR/settings/#video_delay) até os dois coincidirem.

#### Arrastar não faz nada ou começa no meio da tela

Na entrada **ScreenOnAuto**, o Android Auto informa ao app quanto o dedo se moveu, mas não onde começou. Toque primeiro no ponto, espere cerca de meio segundo e arraste; ou use **ScreenOnAuto (Legacy)**, em que o deslize começa onde está o dedo. Detalhes: [**Encaminhamento de toque**](/docs/pt-BR/settings/#accessibility_access).

#### O Google Maps do Android Auto fica preto durante o espelhamento

No Android 15 e mais recentes, enquanto algum app captura a tela (como todo app de espelhamento precisa fazer), o Android oculta apps que considera sensíveis, e o Google Maps pode entrar nessa lista. O mapa do Android Auto então fica preto até o espelhamento parar, e outros apps de espelhamento e de mapas são afetados da mesma forma. Para resolver, ative **Configurações → Opções do desenvolvedor → Desativar as proteções do compartilhamento de tela**. Se as Opções do desenvolvedor não aparecerem, pesquise **Número da versão** nas Configurações e toque nele 7 vezes. Isso também faz o Android deixar de ocultar notificações com códigos de uso único enquanto você compartilha a tela; se isso importa para você, deixe desativado. Depois de ativar, pare o espelhamento e inicie de novo: a configuração só vale quando o espelhamento começa.

#### A barra de navegação do Android Auto continua na tela

A **barra de navegação do Android Auto** na tela do carro é desenhada pelo próprio
Android Auto e o app não pode ocultá-la.

### Recursos privilegiados (Shizuku / root)

#### Um servidor Shizuku iniciado via ADB é encerrado quando você conecta ao carro

Conectar ou desconectar o USB reinicia o ADB, o que encerra o Shizuku. Inicie o Shizuku de novo e o ScreenOnAuto reconecta sozinho; o motivo, e como o Shizuku-Next o reinicia para você, estão em [**Recursos privilegiados → Conexão**](/docs/pt-BR/settings/#root_status) no guia de configurações.

#### Como acordar a tela depois do desligamento

Com [**Desligar a tela do telefone**](/docs/pt-BR/settings/#root_screen_off) ativado, a tela sensível ao toque desliga junto com o painel, então tocar no celular não faz
nada. Toque no botão [**Escurecimento automático**](/docs/pt-BR/settings/#map_action_auto_dim) na tela do carro — alternar o
escurecimento automático acorda a tela (ative o botão antes em [**Botões na tela → Botões
de função**](/docs/pt-BR/settings/#category_control_buttons); ele vem desligado). Ou pressione o botão liga/desliga do celular **duas
vezes**, já que o primeiro toque é o que coloca o sistema para dormir. Parar o
espelhamento ou desconectar o Android Auto também traz a tela de volta.
