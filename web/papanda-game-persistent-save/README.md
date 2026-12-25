# 昨日の星から遊ぼう

[開く](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-game-persistent-save/)

同一オリジンのlocalStorageに点数だけを記録。保存後に再読み込みし、読み戻してみる。保存拒否、不正JSON、不正な値、保存なしは現在値を維持。削除はこの練習用キーだけ。実端末・公開ページ未確認（保存領域をまねたテストでは操作確認済み）。テストは `node web/papanda-game-persistent-save/test.cjs`。
