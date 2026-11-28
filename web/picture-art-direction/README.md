# picture：画面幅に応じて構図を切り替える

この教材は、ブラウザー標準の <picture> と <source media> を使い、画面幅に応じて異なる構図の画像を選びます。外部画像や利用者の入力ファイルは使いません。緑の円を描いた2つのインラインSVGが表示されます。

## ライブデモ

[pictureアートディレクションのデモ](https://papanda925.github.io/Daily-Code-Samples/demos/picture-art-direction/#live)

このURLは、GitHub Pagesの一覧ではなく、この教材を表示する対象ページです。画面の幅を600 CSS pxの境目の前後に変え、「実行」を押してから画像を見比べてください。広い画面では「Full view」、狭い画面では「Close-up」と書かれた画像になります。+ / - や開発者ツールのレスポンシブ表示で幅を変えられます。表示倍率ではなくCSSピクセル幅が判定対象です。

## 実装ファイル

- デモページ: [index.html](../../docs/demos/picture-art-direction/index.html)
- 共通デモコード: [daily.js](../../docs/demos/browser-library-labs/daily.js) の demo ID 48
- 共通スタイル: [daily.css](../../docs/demos/browser-library-labs/daily.css)

## 実験手順

1. ライブデモを開いて「実行」を押します。
2. 表示幅が600 CSS pxより狭い状態で、画像内のラベルが「Close-up」になることを確認します。
3. 表示幅を600 CSS px以上にして、ラベルが「Full view」に変わることを確認します。幅をまたぐたびに選択候補が切り替わります。
4. 同じ画像をCSSで縮小しただけの場合、細部の配置はそのまま小さくなることを考えます。<picture>では別構図を選べます。

### 期待する観察

<source media="(min-width: 600px)"> は600 CSS px以上で候補となり、srcset が全景を指します。それ未満では <source> の条件が合わず、子の <img src> が狭い画面向け画像として使われます。境目の値を変える実験はコードを編集して行います。現行ページの入力欄はこのdemoでは隠されているため、画面幅を変えるのが読者の操作です。

実装は画像をdata URLとして生成します。通信状態や外部画像のアクセス可否に左右されず、ネットワークへ画像データを送信しません。画像選択の切替を実機ブラウザーで確認できていない環境では、実行済みと判断しないでください。

## コードの要点

```js
const picture = document.createElement('picture');
const source = document.createElement('source');
const image = document.createElement('img');

source.media = '(min-width: 600px)';
source.srcset = wideImageDataUrl + ' 1x';
image.src = closeUpImageDataUrl;
image.alt = '中央にある緑の製品';

picture.append(source, image);
```

<picture> 自体は画像を描画しません。選択肢を子の <img> に提供し、最終的な描画と代替テキストは <img> が担います。HTML標準では <source> を <img> より前に置きます。currentSrc は選択されたURLを返しますが、画像の読み込み完了を保証する値ではありません。読み込み完了の判定には load イベントも確認します。

## よくあるつまずき

- **幅を変えてもラベルが変わらない**：幅を変えただけではなく「実行」後に変えます。ブラウザーの表示倍率を変えたとき、CSSピクセル幅が境界を越えたかを確認します。
- **常にフォールバック画像になる**：source が picture の子か、media の括弧や単位が正しいか、srcset URLが有効かを確認します。
- **画像は切り替わるが主役が切れる**：それぞれの構図で伝える内容を確認し、代替テキストが切替前後で伝える主題から外れないようにします。
- **小さい画像がぼやける**：アートディレクションと解像度選択は別の問題です。画面幅だけで候補を切り替える media と、同一構図の解像度候補を選ぶ srcset の記述を混同しないようにします。

## 実務での使いどころと注意

スマートフォンでは人物の顔を大きく見せ、デスクトップでは周辺の状況も含めて見せる商品・記事ビジュアルに向いています。別構図にしても、画像の目的と代替テキストが一致するかをデザイン担当と確認してください。異なる画像が意味する内容まで変わる場合は、単純な表示幅切替が適切か再検討します。

画像候補の選択はブラウザーが行います。実際の表示環境、画面密度、候補の順序、画像形式などにより候補が変わることがあります。今回の教材は幅条件とdata URLだけを扱う小さな例で、写真の最適トリミング、画像CDN、遅延読み込み、実ネットワーク転送量は評価しません。

## 検証状態

教材ソースと既存ページの接続・記述を静的に照合しました。GitHub Pagesを開いて画面幅を動かすブラウザー実機検査は実施できていません。実際の描画結果、支援技術、ブラウザー間差は未確認です。

## 参考資料

- [WHATWG HTML Standard: The picture element](https://html.spec.whatwg.org/multipage/embedded-content.html#the-picture-element)
- [WHATWG HTML Standard: The source element](https://html.spec.whatwg.org/multipage/embedded-content.html#the-source-element)
- [MDN: picture](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/picture)
- [MDN: HTMLImageElement.currentSrc](https://developer.mozilla.org/en-US/docs/Web/API/HTMLImageElement/currentSrc)
- [Mermaid syntax reference](https://mermaid.js.org/intro/syntax-reference.html) — 図の描画にはMermaid 11.12.2をCDNから読み込みます。プロジェクトの[MITライセンス](https://github.com/mermaid-js/mermaid/blob/mermaid%4011.12.2/LICENSE)に従います。

このページは図の表示でMermaid CDNへ通信します。記事に入力する個人情報・機密情報はありませんが、公開Webサイトへのアクセス時には通常の接続情報が相手サーバーに届く可能性があります。
