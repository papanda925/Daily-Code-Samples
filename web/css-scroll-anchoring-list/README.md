# CSSスクロールアンカリング：一覧の表示位置を比較する

Web画面を作り始めた人向け。更新中の障害一覧や通知一覧で、読んでいる行がずれる理由を比較する。

## ライブデモ

[個別デモ（Pages反映・実動作未確認）](https://papanda925.github.io/Daily-Code-Samples/demos/css-scroll-anchoring-list/)

- [HTML](../../docs/demos/css-scroll-anchoring-list/index.html)
- [JavaScript](../../docs/demos/css-scroll-anchoring-list/app.js)
- [検査](verify.cjs)

## 環境と操作
CSS overflow-anchorに対応するブラウザーを使用する。外部ライブラリ不要。ローカルでは index.html を開く。
1. 初期状態は元の記録10付近、scrollTop 432pxを目標とする。
2. 「追加する行数」を3行にして「上に追加」を押す。
3. autoとnoneの先頭の記録名と結果欄のpx差を比較する。
4. 「初期位置に戻す」を押し、5行に変更して再実験する。

| 条件 | autoの期待差 | noneの期待差 |
|---|---:|---:|
| 3行 | +144px | 0px |
| 5行 | +240px | 0px |

対応ブラウザーで補正が働き、境界や抑制条件がない場合の期待値であり、実測保証ではない。結果欄は実際のscrollTopを表示する。行高48pxの固定値を使用する。

## 仕組み
overflow-y:autoで独立したスクロール領域を作り、overflow-anchor:auto/noneを設定する。prependで両方の先頭に同じ行を加える。autoはブラウザーの補正に任せ、noneでは補正を除外する。JavaScriptは補正を強制しない。2回のrequestAnimationFrameで描画機会を挟んで値を読む。48pxの行高を変える場合はCSSとresetのheightを同時に変更する。

## 切り分け
両側が同じ場合はCSS構文対応欄を確認する。先頭や末尾ではなく「初期位置に戻す」から試す。対応表示は構文受理であり、動作保証ではない。追加後に値が違う場合は開発者ツールでoverflow-anchorの計算値と行高を確認する。表示がない場合はapp.jsが同じフォルダーにあるか確認する。

## 安全・出典・検証
架空の記録のみ。追加の外部通信、ストレージ、権限要求、音や点滅なし。新規コードはリポジトリのMITライセンスに従う。外部ライブラリなし。
- https://www.w3.org/TR/css-scroll-anchoring/ （Level 1 Working Draft）
- https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/overflow-anchor

検証：制作環境のJavaScriptで実装関数を模擬DOMに対して実行し、初期化、3行・5行追加、リセット、HTML ID、安全性の静的確認に合格。Node.js用再現検査は `node web/css-scroll-anchoring-list/verify.cjs`。Node.jsでの当該ファイルの実行、実ブラウザーのレイアウト補正、Pages表示はこの時点で未検証。

ブログの編集原稿では、スクロール量と読んでいる行の違い、業務画面への応用を説明する。正式記事IDと公開URLは未確定。
