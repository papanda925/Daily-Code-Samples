# 名札の差し込みを比べる：HTML slot

## ライブデモ


同梱の `index.html` をブラウザーで開き、「担当欄の枠名を誤記にする」を押します。担当欄だけが「担当未定」に変わる想定です。同じボタンで元に戻ります。外から渡す名前 `manager` と、内部枠の `name="manager"` を比較できます。

対応要件：Shadow DOM、HTML template、slotのassignedElements。ブラウザー実機、読み上げ、公開URLは未確認。代替DOM7、静的2条件を確認しました。外部素材や通信はありません。

公開想定：`docs/demos/html-named-slot-desk-card/index.html` と `web/html-named-slot-desk-card/README.md`。
