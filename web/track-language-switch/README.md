# 動画で日本語と英語の字幕を切り替える｜track

この教材では、videoに2つのsubtitle text trackを追加し、再生時刻が字幕cueの範囲に入ると、選んだ言語の字幕を表示します。小さな動画はcanvasからブラウザー内で生成し、字幕データもWebVTT文字列からBlob URLにします。利用者の動画や外部動画ファイルは読み込みません。

## ライブデモ

[日本語・英語・字幕オフを試すライブデモ](https://papanda925.github.io/Daily-Code-Samples/demos/track-language-switch/#live)

## 実装ファイル

- デモ画面: [index.html](../../docs/demos/track-language-switch/index.html)
- 共通JavaScript: [daily.js](../../docs/demos/browser-library-labs/daily.js) のdemo ID 49
- 共通スタイル: [daily.css](../../docs/demos/browser-library-labs/daily.css)

## 実験手順

1. デモの「実行」を押します。ブラウザー内でcanvasを約3.3秒録画して動画を作り、jaとenの字幕trackを用意します。
2. 動画の下の「日本語」を押します。ボタンは動画を1.3秒に戻して再生します。
3. 2秒付近で「字幕の見本」が表示されることを想定しています。
4. 「English」を押して、同じ区間が「Sample caption」になることを比べます。
5. 「字幕オフ」を押し、同じ動画区間で字幕が表示されないことを確かめます。

WebVTT cueは1.0秒から3.2秒までです。各ボタンはvideo.currentTimeを1.3秒に設定し、選択したtrackだけをshowingに、残りをdisabledにして再生します。結果は同じ動画・同じ時刻で字幕だけが変わることです。

## コードの要点

以下は実装をHTMLで記述する場合の基本形です。教材本体は同じtrack情報をJavaScriptで生成しています。

```html
<video controls>
  <track
    kind="subtitles"
    src="subtitles-ja.vtt"
    srclang="ja"
    label="日本語"
  >
  <track
    kind="subtitles"
    src="subtitles-en.vtt"
    srclang="en"
    label="English"
  >
</video>
```

- kindはtrackの用途を指定します。subtitlesは、動画の台詞を別言語で表示する用途です。音声以外の重要な音や話者の情報を文字にするcaptionsとは目的が異なります。
- srclangは字幕データの言語コード、labelは利用者に見せる表示名です。
- WebVTTは時刻付きのテキスト形式です。先頭のWEBVTTに続いて、cueの開始・終了時刻と字幕文を置きます。
- TextTrack.modeがshowingなら字幕を表示し、disabledならそのtrackを無効にします。hiddenは字幕を画面に出さずcueを処理したい場合に使います。

## うまくいかないとき

- **「実行できませんでした。この環境では動画生成に対応していません。」**：この教材はHTMLCanvasElement.captureStream()とMediaRecorderを必要とします。片方が使えないブラウザーでは動画を生成できません。別の最新ブラウザーで試すか、コードの実装欄でAPIチェックを確認してください。
- **字幕が出ない**：「日本語」または「English」を押し、再生が始まったか、再生位置が1.3秒付近へ戻ったかを見ます。字幕が出るcueの範囲は1.0〜3.2秒です。
- **オフにしたのに字幕が残る**：日本語と英語の両trackをdisabledにします。再生を一度止めて再確認します。
- **実動画で字幕が読み込まれない**：WebVTTの先頭がWEBVTTであること、UTF-8とtext/vttであること、開始時刻が終了時刻より前であること、videoの再生時刻とcue時刻が一致することを確認します。外部URLの字幕は配信設定やCORSも確認します。

## 仕事での活用と制約

製品説明、社内研修、操作動画に複数言語の字幕を付ける際、同じ映像に字幕trackを追加すれば動画ファイルを言語ごとに複製せずに済みます。ただし、字幕は音声の翻訳だけとは限りません。聴覚障害のある人にも必要な効果音・話者情報を伝えるならcaptionsを用意します。字幕の正確さ、話者名、表示タイミングを公開前に確認してください。

デモはブラウザーのMediaRecorderで作った数秒の動画と短い架空のcueだけを使います。長い動画、字幕の編集・同期ツール、実ファイルのアップロード、文字起こしは対象外です。captureStreamやMediaRecorderの形式対応、字幕メニューの表示はブラウザーやOSで差があり得ます。今回はPages上の実機動作、各ブラウザーの字幕UI、画面読み上げ、字幕品質を確認していません。

このページの図解はMermaid 11.12.2をCDNから読み込みます。デモ本体の動画・字幕はブラウザー内で生成され、外部へアップロードされません。ページを開くと配信元へ通常の接続情報が送られる点は、公開Webサイト一般と同様です。

## 参考資料

- [WHATWG HTML Standard: track element](https://html.spec.whatwg.org/multipage/media.html#the-track-element)
- [MDN: track element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/track)
- [MDN: TextTrack.mode](https://developer.mozilla.org/en-US/docs/Web/API/TextTrack/mode)
- [W3C: WebVTT](https://www.w3.org/TR/webvtt1/)
- [MDN: HTMLCanvasElement.captureStream()](https://developer.mozilla.org/en-US/docs/Web/API/HTMLCanvasElement/captureStream)
- [MDN: MediaRecorder](https://developer.mozilla.org/en-US/docs/Web/API/MediaRecorder)
- Mermaidの[MITライセンス](https://github.com/mermaid-js/mermaid/blob/mermaid%4011.12.2/LICENSE)
