# 共有PC：残った画面とログイン状態

[体験教材](https://papanda925.github.io/Daily-Code-Samples/demos/shared-pc-logout-state-lab/)

画面に残った情報と、サーバーの利用許可を別々に考えて、安全に利用を終える。

この教材は架空の四つの状態を表示します。実際のログイン、ブラウザー履歴、キャッシュ、Cookieには触れません。

1. 画面が残るが利用許可は失効しているケースを選ぶ。
2. 画面が消えているが利用許可が残るケースを比べる。
3. 両方の対策が済んだケースを確認。実際に他人の画面が出たら試さず閉じて窓口に伝える。

実際の共有端末では状態を探るために他人の情報を開かず、使用した画面を閉じ、組織の利用終了手順に従います。管理者は許可された環境の架空データで二つの対策を別々に確認します。

- model.mjs：条件と比較結果を計算し、理由を返す。
- app.mjs：条件変更と判定、リセットを画面に反映。
- `node concepts/shared-pc-logout-state-lab/test.mjs` と `node concepts/shared-pc-logout-state-lab/test-ui.mjs` で計算と模擬DOMを検査。

- [RFC 9111 §6：履歴とHTTPキャッシュ](https://www.rfc-editor.org/rfc/rfc9111.html#section-6)
- [Chrome：bfcacheとno-store](https://developer.chrome.com/docs/web-platform/bfcache-ccns)
- [OWASP：セッション管理](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html)
