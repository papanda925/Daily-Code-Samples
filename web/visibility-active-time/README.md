# 背景タブでカウンターを止める｜Page Visibility API

タブが非表示だった時間をカウンターへ足さず、表示していた区間だけを合計する教材です。HTML StandardのPage Visibility仕様とMDNのAPI説明をもとに、ブラウザー標準API `document.hidden` と `visibilitychange` を使います。

## ライブデモ

[表示中だけ進むカウンターを試す](https://papanda925.github.io/Daily-Code-Samples/demos/visibility-active-time/#live)

- 公開用HTML: [index.html](../../docs/demos/visibility-active-time/index.html)
- 共通JavaScript: [daily.js](../../docs/demos/browser-library-labs/daily.js)
- Mermaidを含む図の描画は外部ライブラリー取得が必要です。通信できない場合も、本文中の図の説明とソースを参照できます。

## 操作手順

1. デモページで「実行」を押します。初期状態では計測は始まっていません。
2. 結果欄に「別のタブへ移って戻ってください。」と表示されたら、表示中の秒数を覚えます。
3. 別タブへ移り、数秒待ってからデモへ戻ります。
4. 背景にしていた秒数が一括で加算されていないことを確かめます。
5. 「実行」をもう一度押すと、前の計測を片付けて最初から測り直します。

このデモは入力値を使いません。HTML上の共通入力欄は教材ID 54では非表示になります。操作条件を変えるには、背景で待つ長さや表示・非表示の切り替え回数を変えてください。

## 期待する観察

- 表示状態での時間は区間ごとに加算されます。
- hiddenへ変わった時点で進行中の区間を確定します。
- visibleへ戻ると新しい区間が始まります。
- 背景タブでは数値の画面更新が遅れたり止まったりする場合があります。カウンターは更新回数を数えるのではなく、`performance.now()`の差から表示中の経過時間を計算します。

## 実装の要点

共有ランナーのID 54は、開始時に `document.hidden` を見て表示中区間の開始時刻を持ちます。`visibilitychange`を購読し、非表示時に `performance.now() - start` を合計へ移し、再表示時に次の区間を開始します。100ミリ秒の `setInterval` は結果欄を更新するためのもので、ブラウザーにタイマー停止を命じるものではありません。背景タブのタイマーはブラウザーにより制限されることがあります。

主要な式は次のとおりです。

```javascript
visibleMs += performance.now() - visibleFrom;
```

この教材は可視区間の合計を観察する例です。ページを見ていたこと、利用者が作業したこと、勤怠時間や請求時間を証明しません。重要な業務記録には使わないでください。

## うまくいかないとき

- 値が増えないときは「実行」を押したか確かめます。
- 戻った直後に少し増えるのは、visibleへ戻った後の区間が始まるためです。
- 背景で表示が更新されないのはブラウザーの実装・省電力制御の影響を受けます。前後の表示中値を比較してください。
- 再読み込み後は計測がリセットされます。保存機能はありません。

## 検証

- JavaScript構文とID 54の時間区間ロジックをローカルで静的・シミュレーション検査しました。
- HTMLと共通ランナーをGitHub上で照合しました。
- GitHub PagesのライブURLはこの実行環境で403となり、ページ表示と実ブラウザーのタブ切替操作は未確認です。
- ライブデモは個人情報・入力値を必要としません。共通図描画には外部通信があります。

## 参考資料

- [HTML Standard: Page visibility](https://html.spec.whatwg.org/multipage/interaction.html#page-visibility)
- [MDN: Page Visibility API](https://developer.mozilla.org/en-US/docs/Web/API/Page_Visibility_API)
- [MDN: Document.visibilityState](https://developer.mozilla.org/en-US/docs/Web/API/Document/visibilityState)
