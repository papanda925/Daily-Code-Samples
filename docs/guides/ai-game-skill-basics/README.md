# AIゲーム制作スキル 基本のキ｜教材ライブラリ

ゲームが好きならプログラムの経験がなくても始められます。AIに頼む言葉を選び、できたゲームを遊んで、違いを見つけましょう。

- [32のプロンプト集](PROMPTS.md)：依頼文をコピーして、自分のゲーム用に変える。
- [32のプログラム技術集](TECHNIQUES.md)：コードの抜粋と完成HTMLを探す。
- [灯台パンダの冒険](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-32-lighthouse-adventure/)：星を三つ集めて灯台へ行く完成例。

## 自分の作品に使える追加教材

- [自分のゲームの企画カード](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-game-idea-card/)：条件を自分で選び、AIへの依頼文にする。第1〜3回で利用できる。
- [昨日の星から遊ぼう](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-game-persistent-save/)：ブラウザーを更新して保存から戻る実践。第20回で利用できる。

## 32の教材を探す

ゲームを作る前の意思伝達から始め、最小のゲーム、絵、遊び、使いやすさ、修正、完成へ進みます。必要な回からでも試せます。

### 第1〜5回：遊びのアイデアをAIに伝える

作るもの、言葉、未決定の条件、画面、仕事の順番を決める。

1. **完成条件**：AIにゲームを作ってもらうための3つの約束 — 遊び方と完成条件を決め、AIに具体的な依頼文を伝えられるようになる。 ｜ [操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-skill-request-card/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/99b02cdeddf87ea6179a613cda26e45c47397d44/docs/demos/papanda-skill-request-card/index.html)
2. **HP・得点・当たり判定**：HP・得点・当たり判定は何が違う？ — HP・得点・当たり判定を区別し、AIに数字と条件で伝える。 ｜ [操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-08-game-words/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/faa3aebb652524e1d170553104587fee50e61751/docs/demos/papanda-ai-game-basic-08-game-words/index.html)
3. **未確定条件の質問**：AIが勝手にゲームの内容を決めない頼み方 — まだ決まっていない条件を見つけ、AIに質問してもらう。 ｜ [操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-09-ask-first/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/faa3aebb652524e1d170553104587fee50e61751/docs/demos/papanda-ai-game-basic-09-ask-first/index.html)
4. **画面設計**：ゲーム画面の配置を絵でAIに伝える方法 — 画面の配置と操作場所を絵や言葉にし、AIに伝える。 ｜ [操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-10-wireframe/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/faa3aebb652524e1d170553104587fee50e61751/docs/demos/papanda-ai-game-basic-10-wireframe/index.html)
5. **段階分け**：AIにゲーム制作を一度に頼まない理由 — 必要な仕事を小さな順番に分け、一つずつAIに頼む。 ｜ [操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-11-small-tasks/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/faa3aebb652524e1d170553104587fee50e61751/docs/demos/papanda-ai-game-basic-11-small-tasks/index.html)

### 第6〜7回：最初の遊べるゲームを作る

最小の一周とPC・スマホの操作を実際に試す。

6. **最小の一周**：最初のゲームは「遊びの一周」から作ろう — 開始から達成、再挑戦までを遊び、AIに最小のゲームを頼めるようになる。 ｜ [操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-skill-first-play-loop/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/99b02cdeddf87ea6179a613cda26e45c47397d44/docs/demos/papanda-skill-first-play-loop/index.html)
7. **PC・スマホの入力**：PCとスマホで同じゲーム操作を作るには？ — キーと画面ボタンで同じ動きを頼み、端末による操作の違いを確かめる。 ｜ [操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-skill-input-actions/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/99b02cdeddf87ea6179a613cda26e45c47397d44/docs/demos/papanda-skill-input-actions/index.html)

### 第8〜11回：主人公と世界の絵を作る

形、表情、歩く絵、背景を別の部品として扱う。

8. **主人公の形**：自分だけのゲームキャラクターを作る頼み方 — 形と色を指定して、自分の主人公をAIに作ってもらう。 ｜ [操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-12-character-shape/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/faa3aebb652524e1d170553104587fee50e61751/docs/demos/papanda-ai-game-basic-12-character-shape/index.html)
9. **表情**：同じキャラクターの表情だけを変えるには？ — 同じ主人公の特徴を保ったまま、表情だけをAIに変えてもらう。 ｜ [操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-13-character-emotion/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/faa3aebb652524e1d170553104587fee50e61751/docs/demos/papanda-ai-game-basic-13-character-emotion/index.html)
10. **歩くコマ**：四枚の絵でキャラクターを歩かせる方法 — 歩く絵を一コマずつ決め、AIに動きを伝える。 ｜ [操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-14-walk-frames/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/faa3aebb652524e1d170553104587fee50e61751/docs/demos/papanda-ai-game-basic-14-walk-frames/index.html)
11. **背景**：ゲームの背景に奥行きを出すには？ — 遠い背景と近い背景の動きの違いをAIに伝える。 ｜ [操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-15-background-layers/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/faa3aebb652524e1d170553104587fee50e61751/docs/demos/papanda-ai-game-basic-15-background-layers/index.html)

### 第12〜18回：場所と遊びの仕組みを作る

座標から地図へ進み、当たり、ジャンプ、敵、HP、点数を学ぶ。

12. **座標**：ゲームの場所を「座標」でAIに伝える方法 — 横・縦の数字で主人公の位置を指定できるようになる。 ｜ [操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-17-coordinates/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/faa3aebb652524e1d170553104587fee50e61751/docs/demos/papanda-ai-game-basic-17-coordinates/index.html)
13. **マス地図**：遊べる迷路をAIに作ってもらう方法 — マスごとに床・壁・ゴールを決め、AIに地図を伝える。 ｜ [操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-16-tile-map/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/faa3aebb652524e1d170553104587fee50e61751/docs/demos/papanda-ai-game-basic-16-tile-map/index.html)
14. **当たり判定**：絵が触れたのに当たらない？ 当たり判定の作り方 — 絵の見た目と接触する範囲を区別し、AIに当たり判定を指定する。 ｜ [操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-18-hitbox/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/faa3aebb652524e1d170553104587fee50e61751/docs/demos/papanda-ai-game-basic-18-hitbox/index.html)
15. **ジャンプ**：ゲームのジャンプを作る仕組み — ジャンプの初速と落ちる速さを指定して、動きを比べる。 ｜ [操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-19-jump/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/faa3aebb652524e1d170553104587fee50e61751/docs/demos/papanda-ai-game-basic-19-jump/index.html)
16. **敵の往復**：敵を決まった道で往復させる方法 — 敵の位置・進む向き・折り返す条件をAIに伝える。 ｜ [操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-20-enemy-patrol/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/faa3aebb652524e1d170553104587fee50e61751/docs/demos/papanda-ai-game-basic-20-enemy-patrol/index.html)
17. **HPと無敵時間**：ダメージを受けた後の無敵時間はなぜ必要？ — ダメージ後の体力と無敵時間を分けて指定する。 ｜ [操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-21-health-shield/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/faa3aebb652524e1d170553104587fee50e61751/docs/demos/papanda-ai-game-basic-21-health-shield/index.html)
18. **得点ルール**：ゲームの得点に違いをつける方法 — 宝石の種類ごとに何点増えるかを決め、AIに伝える。 ｜ [操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-22-score-rules/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/faa3aebb652524e1d170553104587fee50e61751/docs/demos/papanda-ai-game-basic-22-score-rules/index.html)

### 第19〜22回：難しさ・保存・使いやすさを整える

条件を一つだけ変え、保存、画面幅、色以外の目印を試す。

19. **難易度**：ゲームの難しさをどう調整する？ — 一つの条件を変えて難易度を比べ、自分で調整する。 ｜ [操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-23-difficulty/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/faa3aebb652524e1d170553104587fee50e61751/docs/demos/papanda-ai-game-basic-23-difficulty/index.html)
20. **保存と復元**：ブラウザーゲームの途中を保存して続きから遊ぶ方法 — 今の状態と保存した状態を区別し、セーブとロードを依頼する。 ｜ [操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-24-save-load/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/faa3aebb652524e1d170553104587fee50e61751/docs/demos/papanda-ai-game-basic-24-save-load/index.html)
21. **画面幅**：スマホでも押しやすいゲーム画面を作る方法 — 画面幅で配置を変え、操作ボタンが隠れないようAIに頼む。 ｜ [操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-25-responsive/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/faa3aebb652524e1d170553104587fee50e61751/docs/demos/papanda-ai-game-basic-25-responsive/index.html)
22. **色以外の目印**：色が分からなくても勝敗が伝わるゲーム画面 — 文字・形・色の組合せで成功や失敗を分かるようにする。 ｜ [操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-26-color-and-labels/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/faa3aebb652524e1d170553104587fee50e61751/docs/demos/papanda-ai-game-basic-26-color-and-labels/index.html)

### 第23〜31回：元の作品を守りながら直す

版を残してから共通化・配色・不具合再現・中断修正・機能追加・画像指示・検査へ進む。

23. **版の比較**：AIの修正でゲームが壊れたときに元へ戻す方法 — 修正前の版を残し、必要なときに元へ戻せるようにする。 ｜ [操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-29-version-compare/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/faa3aebb652524e1d170553104587fee50e61751/docs/demos/papanda-ai-game-basic-29-version-compare/index.html)
24. **共通の状態と検査**：複数のゲームで同じ処理を使い回すには？ — 二つのゲームの同じ約束を見つけ、AIに繰り返し使う条件を伝える。 ｜ [操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-skill-common-game-tests/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/99ef6a86c93a6b8f07b5a22494d7f472bca9c2ba/docs/demos/papanda-skill-common-game-tests/index.html)
25. **配色変更**：ゲームのルールを壊さず見た目だけ変える方法 — 色を変えても遊び方が変わらないことを確かめ、AIに変更範囲を伝える。 ｜ [操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-skill-palette-invariance/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/99ef6a86c93a6b8f07b5a22494d7f472bca9c2ba/docs/demos/papanda-skill-palette-invariance/index.html)
26. **不具合の再現**：バグをAIに直してもらうための4つの情報 — バグが起きた操作を順番に伝え、AIと再現する。 ｜ [操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-27-bug-replay/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/faa3aebb652524e1d170553104587fee50e61751/docs/demos/papanda-ai-game-basic-27-bug-replay/index.html)
27. **入力の中断**：ゲームの長押しが止まらない不具合を直す方法 — 長押しが止まらない例を比べ、AIに直す場所だけを伝える。 ｜ [操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-skill-pointercancel-scope/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/99ef6a86c93a6b8f07b5a22494d7f472bca9c2ba/docs/demos/papanda-skill-pointercancel-scope/index.html)
28. **機能追加**：今のゲームを壊さず新しい機能を追加する方法 — 既存の遊びを残し、追加機能だけをAIに頼む。 ｜ [操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-28-add-feature/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/faa3aebb652524e1d170553104587fee50e61751/docs/demos/papanda-ai-game-basic-28-add-feature/index.html)
29. **画像で修正**：スクリーンショットでAIに画面を直してもらう方法 — 画像で困る箇所を示し、変更する場所と残す場所を伝える。 ｜ [操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-30-visual-feedback/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/faa3aebb652524e1d170553104587fee50e61751/docs/demos/papanda-ai-game-basic-30-visual-feedback/index.html)
30. **完成確認**：AIのゲームが本当に完成したか確かめる方法 — ゲームを自分で遊び、AIが確認したことと自分で確認することを分ける。 ｜ [操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-skill-verification-matrix/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/99ef6a86c93a6b8f07b5a22494d7f472bca9c2ba/docs/demos/papanda-skill-verification-matrix/index.html)
31. **テストの範囲**：AIのテスト合格は何を保証するのか？ — テストの合格範囲を判断し、見た目や楽しさを自分で確かめる。 ｜ [操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-31-test-vs-eyes/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/faa3aebb652524e1d170553104587fee50e61751/docs/demos/papanda-ai-game-basic-31-test-vs-eyes/index.html)

### 第32回：灯台パンダの冒険を完成させる

必要な技術を組み合わせて一つのゲームを確認する。

32. **完成ゲーム**：AIと一緒に自分のゲームを一つ完成させよう — 学んだ条件・地図・移動・得点・終了を組み合わせ、AIと一つのゲームを完成させる。 ｜ [操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-32-lighthouse-adventure/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/006894055e9e8674beab87cab407c23fc93653e2/docs/demos/papanda-ai-game-basic-32-lighthouse-adventure/index.html)

教材の計算・操作処理は確認済みです。実際のPC・スマホ画面や公開URLの応答は別途確認が必要です。開けない場合は完成HTMLをダウンロードしてブラウザーで試してください。
