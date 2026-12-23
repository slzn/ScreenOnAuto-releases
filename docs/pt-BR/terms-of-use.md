---
title: "Termos de Uso"
description: "Os termos de uso do ScreenOnAuto: uso gratuito, a sua responsabilidade ao dirigir, os recursos privilegiados e a ausência de garantia."
lang: pt-BR
slug: terms-of-use
permalink: /docs/pt-BR/terms-of-use/
date: 2026-11-18
last_modified_at: 2026-12-23
---

# Termos de Uso

Estes termos abrangem o ScreenOnAuto, um app Android desenvolvido por Chih-En Liu, e o site screenonauto.lzn.idv.tw, incluindo a página de instalação em `/join/`. Ao instalar ou usar o ScreenOnAuto, você concorda com eles. Se não concordar, não use o app.

## Uso do app

O ScreenOnAuto é gratuito. Você não pode modificar ou descompilar o app e redistribuir o resultado, nem republicar o app, ou qualquer coisa apresentada como ele, com o nome ScreenOnAuto, inclusive em lojas de apps. Compartilhar links para as páginas oficiais de download é bem-vindo.

Obtenha o app somente pelos canais oficiais: a [página de releases no GitHub](https://github.com/slzn/ScreenOnAuto-releases/releases) e o programa de testes do Google Play na [página de instalação](/join/?lang=pt-BR). Cópias de outros lugares podem ter sido adulteradas.

## Segurança ao dirigir

Você é responsável pela forma como usa o ScreenOnAuto em um veículo.

- Mantenha sempre os olhos na estrada. Não opere o app, nem assista ao que ele mostra, enquanto dirige.
- Siga as leis de trânsito do lugar onde você dirige. Em muitos lugares, assistir a vídeos ou usar uma tela enquanto dirige é ilegal, seja qual for o app que os exibe.
- Se você dirige a trabalho, como taxista, motorista de aplicativo ou entregador, siga também as regras do seu empregador ou da plataforma.
- Configure o espelhamento antes de sair, ou deixe um passageiro usá-lo.

O desenvolvedor não se responsabiliza por acidentes, multas ou quaisquer outras consequências do uso do app enquanto se dirige.

## Recursos que alteram configurações do sistema

Alguns recursos alteram configurações do sistema do celular durante o espelhamento e as restauram quando ele termina:

- com Shizuku ou root: o tamanho da tela, a densidade, o tema, o tamanho da fonte, o modo de navegação e o launcher padrão (app de tela inicial);
- Travar orientação no Android 16 e posteriores em modo tablet: o bloqueio de rotação do sistema.

A restauração pode falhar, por exemplo se a conexão com o Shizuku cair no momento em que você desconecta o cabo. Você usa esses recursos por sua conta e risco. Se uma configuração continuar alterada, volte-a no app Configurações do celular. O tamanho da tela e a densidade também podem ser redefinidos com `adb shell wm size reset` e `adb shell wm density reset`.

Desligar a tela do telefone, também com Shizuku ou root, desliga a tela do celular durante o espelhamento. Se a tela não voltar a acender, pressione o botão liga/desliga do celular duas vezes.

[Não perguntar ao iniciar o espelhamento](/docs/pt-BR/settings/#root_skip_consent), também com Shizuku ou root, permite que o app inicie a captura de tela sem o aviso do Android. Isso não é desfeito quando o espelhamento termina: permanece até você desativar a opção ou desinstalar o app.

## Android Auto e Google Play

Este projeto não é afiliado, endossado ou patrocinado pelo Google. Android Auto é uma marca registrada da Google LLC.

O app depende do comportamento do Android Auto, do Android e do Google Play, que o Google pode mudar a qualquer momento. Uma atualização de qualquer um deles pode fazer alguns ou todos os recursos pararem de funcionar, e nem sempre é possível corrigir. O programa de testes do Google Play na página de instalação pode mudar, ser pausado ou encerrado a qualquer momento.

## Sem garantia

O ScreenOnAuto e o seu site são fornecidos "no estado em que se encontram" e "conforme disponíveis", sem garantia de qualquer tipo, expressa ou implícita, incluindo garantias de comercialização, adequação a um fim específico e não violação. Não há garantia de que o app funcione com o seu celular ou carro, nem de que funcione sem interrupções ou erros.

## Limitação de responsabilidade

Na máxima extensão permitida por lei, o desenvolvedor não se responsabiliza por quaisquer danos diretos, indiretos, incidentais ou consequenciais decorrentes do uso, ou da impossibilidade de uso, do ScreenOnAuto ou do seu site. Isso inclui acidentes, multas, perda de dados e danos ao seu celular ou carro.

## Suporte e doações

O suporte é dado no [GitHub](https://github.com/slzn/ScreenOnAuto-releases/issues) na medida do possível, sem prazo de resposta garantido. As doações são voluntárias. Elas apoiam o desenvolvimento e não compram recursos, suporte nem qualquer garantia.

## Privacidade

O tratamento dos dados é descrito na [Política de Privacidade](/docs/pt-BR/privacy-policy/).

## Alterações

Estes termos podem ser atualizados. A nova versão será publicada nesta página e a data de “Última atualização” abaixo será alterada. Continuar usando o ScreenOnAuto após uma alteração significa que você aceita os novos termos.

## Contato

Abra uma issue no [GitHub](https://github.com/slzn/ScreenOnAuto-releases/issues) ou envie um e-mail para screenonauto@gmail.com.
