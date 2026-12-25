# AIゲーム制作：32のプロンプト集

ゲームを作りたい人が、AIへの依頼文としてコピーし、数字や条件を自分の遊びに合わせて変えられる例です。問題が起きたら操作、期待結果、実際の結果、変えない部分を伝えましょう。AIの出力は必ず自分でも確かめてください。以下は連載の教材で扱った依頼文です。各回は独立した練習で、すべてを一度に実装する指示ではありません。

## 1. 完成条件

[操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-skill-request-card/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/99b02cdeddf87ea6179a613cda26e45c47397d44/docs/demos/papanda-skill-request-card/index.html)

```text
ブラウザーで動く星集めゲームを1本作る。
開始後、星ボタンを押すと1個ずつ増え、3個で終了。
終了後の入力は無効、再挑戦で0個に戻す。
HTML/CSS/JavaScriptだけで最小の一周を作る。
PCとスマホの標準ボタン、外部通信なし。
実際にできた検査と未確認の項目を分けて報告する。
```

## 2. 最小の一周

[操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-skill-first-play-loop/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/99b02cdeddf87ea6179a613cda26e45c47397d44/docs/demos/papanda-skill-first-play-loop/index.html)

```text
灯を3つともすゲームをHTMLで作ってください。
最初は丸印と数字だけでよいです。
開始→点灯→3灯完成→再挑戦の一周を実装。
進行の状態と画面表示を分ける。
開始前・終了後の点灯を無効にし、再挑戦は0灯。
一周の検査と実機で未確認の項目を報告してください。
```

## 3. PC・スマホの入力

[操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-skill-input-actions/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/99b02cdeddf87ea6179a613cda26e45c47397d44/docs/demos/papanda-skill-input-actions/index.html)

```text
横5マスのゲームをPCとスマホで遊べるようにする。
左右矢印キーと画面の左右ボタンを用意する。
どちらもleft/rightへ変換し、moveを一つだけ作る。
一入力で一マス、0〜4の範囲に収める。
ゲーム領域外のキー、Tab操作を妨げない。
同じ操作回数なら同じ位置になるか確認する。
```

## 4. 共通の状態と検査

[操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-skill-common-game-tests/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/99ef6a86c93a6b8f07b5a22494d7f472bca9c2ba/docs/demos/papanda-skill-common-game-tests/index.html)

```text
ゲームA：星を3回選ぶ
ゲームB：月、星、月の正解数を数える
共通条件：
開始前は入力を受け付けない。
開始時と再挑戦時は、得点と手数を0にする。
3手で終了し、終了後の入力では何も変更しない。
各ゲームの状態は独立させる。
確認結果は、実行環境と未確認項目を分ける。
```

## 5. 入力の中断

[操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-skill-pointercancel-scope/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/99ef6a86c93a6b8f07b5a22494d7f472bca9c2ba/docs/demos/papanda-skill-pointercancel-scope/index.html)

```text
現象：押している途中でpointercancelが来ると、移動が残る。
期待：開始したpointerIdと一致する中断で押下中を解除する。
固定：移動速度は1 tickあたり1、到着位置は12。
変えない：見た目、得点、操作ボタン、通常の離す動作。
検収：同じイベント列を旧版と修正版へ渡す。
       中断前は位置2、修正版は中断後も位置2。
       別のIDの中断、通常のup、再挑戦も確認。
```

## 6. 配色変更

[操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-skill-palette-invariance/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/99ef6a86c93a6b8f07b5a22494d7f472bca9c2ba/docs/demos/papanda-skill-palette-invariance/index.html)

```text
目的：オーロラ配色を暖色のミルクティー配色へ変更する。
変更箇所：CSSカスタムプロパティ・配色選択の表示。
固定箇所：transition関数、記号の順番、得点、手数、終了・再挑戦条件。
試験：同じ入力列を変更前後で実行し、全ての状態が一致するか確認。
画面確認：配色を変更した途中の点数とフォーカス、文字の見え方も確認。
未確認：スマホ実機等は結果を別に記録する。
```

## 7. 完成確認

[操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-skill-verification-matrix/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/99ef6a86c93a6b8f07b5a22494d7f472bca9c2ba/docs/demos/papanda-skill-verification-matrix/index.html)

```text
対象：3つの灯を切り替え、全点灯で終了するブラウザーゲーム。
ゲーム規則を固定し、次の欄を独立して記録する。
A 静的確認：HTML属性・ボタン名・外部依存。
B ルール検査：入力→期待状態→実際の結果。
C 代用DOM：クリック処理から表示更新への接続。
D PC実ブラウザー：操作順・表示・フォーカス。
E スマホ実機：タップと縦画面・中断時。
F 公開ページ：固定版の配信と実際のURL到達。
実施していない試験は未確認、起動できなければエラーを記録。
```

## 8. HP・得点・当たり判定

[操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-08-game-words/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/faa3aebb652524e1d170553104587fee50e61751/docs/demos/papanda-ai-game-basic-08-game-words/index.html)

```text
1. 初期HPは3。
2. 宝石に触れたら得点を10増やす。
3. 敵に触れたらHPを1減らす。
4. HPが0で操作を終了する。
5. 再挑戦でHP3、得点0へ戻す。
6. 今回はボタンで接触を再現し、当たり判定の実装は第18回に分ける。
```

## 9. 未確定条件の質問

[操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-09-ask-first/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/faa3aebb652524e1d170553104587fee50e61751/docs/demos/papanda-ai-game-basic-09-ask-first/index.html)

```text
1. まだコードを書かないで。
2. 星を集めるブラウザーゲームについて、ゴール・操作・再挑戦の条件で分からないことを先に質問してください。
3. 答えた条件だけを確定版にまとめ、私の確認を受けてから作成してください。
4. 決まっていないタイマー、敵、通信は追加しないでください。
```

## 10. 画面設計

[操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-10-wireframe/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/faa3aebb652524e1d170553104587fee50e61751/docs/demos/papanda-ai-game-basic-10-wireframe/index.html)

```text
1. 縦長スマホ画面を先に設計する。
2. 上にHPと得点、中央に遊ぶ場所、下に左右と開始のボタンを置く。
3. 大切な操作は見える場所に置き、点数をゲームに重ねて隠さない。
4. デザインを作る前に、箱だけの画面案を提示してください。
```

## 11. 段階分け

[操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-11-small-tasks/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/faa3aebb652524e1d170553104587fee50e61751/docs/demos/papanda-ai-game-basic-11-small-tasks/index.html)

```text
1. 一つのゲームを3段階に分ける。
2. 第1段階は基本ルール、第2段階はボタンと画面への反映、第3段階は装飾。
3. 各段階で実際に確認できる結果と保存するファイルを示す。
4. 前の段階ができていなければ、先に原因を直して、次の段階へ進まない。
```

## 12. 主人公の形

[操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-12-character-shape/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/faa3aebb652524e1d170553104587fee50e61751/docs/demos/papanda-ai-game-basic-12-character-shape/index.html)

```text
1. オリジナルの灯台係パンダを、160×160のSVGで作る。
2. 丸い顔、耳、目、帽子、スカーフ。
3. 背景は透明。
4. 帽子の形とスカーフの色だけを変更できるようにする。
5. 実在のキャラクターを模倣しない。
6. 小さな表示でも形が分かるか比較する。
```

## 13. 表情

[操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-13-character-emotion/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/faa3aebb652524e1d170553104587fee50e61751/docs/demos/papanda-ai-game-basic-13-character-emotion/index.html)

```text
1. 第12回の帽子と黄色いスカーフの灯台パンダを土台にする。
2. 顔の外形、耳、帽子、色を固定し、待機・喜び・驚き・休憩で目と口を変える。
3. 状態の名前も文字で示す。
4. 背景は透明、顔の大きさは同じ。
```

## 14. 歩くコマ

[操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-14-walk-frames/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/faa3aebb652524e1d170553104587fee50e61751/docs/demos/papanda-ai-game-basic-14-walk-frames/index.html)

```text
1. 主人公の顔と帽子を維持し、足だけを左前・中間・右前・中間の4コマへ変える。
2. コマ番号を表示し、次のボタンで一つ進める。
3. 最後は1コマ目へ戻す。
4. 時間で自動再生する処理はまだ追加しない。
```

## 15. 背景

[操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-15-background-layers/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/faa3aebb652524e1d170553104587fee50e61751/docs/demos/papanda-ai-game-basic-15-background-layers/index.html)

```text
1. 夜の山と手前の道の2レイヤーをSVGで作る。
2. 1回右へ進むと道は10、山は5だけ左へ移動させる。
3. 同じ速さの比較ボタンも用意する。
4. 動きの量を数字で示す。
5. 主人公の移動や得点は変えない。
```

## 16. マス地図

[操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-16-tile-map/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/faa3aebb652524e1d170553104587fee50e61751/docs/demos/papanda-ai-game-basic-16-tile-map/index.html)

```text
1. 横4、縦3のマスの地図を作る。
2. 左上(0,0)が開始、右上(3,0)がゴール。
3. 壁は(1,0)と(1,1)、他は床。
4. 上下左右に1マスだけ動ける。
5. 壁と外側には進めない。
6. 開始からゴールへ進める経路をテストする。
```

## 17. 座標

[操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-17-coordinates/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/faa3aebb652524e1d170553104587fee50e61751/docs/demos/papanda-ai-game-basic-17-coordinates/index.html)

```text
1. 横4、縦3のマスの左上を(0,0)とする。
2. 右へ進むとxが増え、下へ進むとyが増える。
3. 主人公は(1,1)、宝石は(3,2)。
4. 上下左右ボタンで一マス移動し、座標を表示する。
5. マスの外に出ない。
```

## 18. 当たり判定

[操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-18-hitbox/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/faa3aebb652524e1d170553104587fee50e61751/docs/demos/papanda-ai-game-basic-18-hitbox/index.html)

```text
1. 敵の範囲は横70〜100、主人公の左端は0から10ずつ進め、判定の幅は20または35にする。
2. 重なりは主人公左端が敵右端より小さく、主人公右端が敵左端より大きい場合。
3. 端だけ接する場合は当たりにしない。
4. 箱と数値を表示する。
```

## 19. ジャンプ

[操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-19-jump/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/faa3aebb652524e1d170553104587fee50e61751/docs/demos/papanda-ai-game-basic-19-jump/index.html)

```text
1. 地面の高さは0。
2. ジャンプ開始時の上向き速度は4。
3. 時間を一つ進めるごとに高さへ速度を足し、速度を1減らす。
4. 高さが0以下なら地面に戻して速度0にする。
5. 空中で再ジャンプさせない。
6. 数値を表示する。
```

## 20. 敵の往復

[操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-20-enemy-patrol/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/faa3aebb652524e1d170553104587fee50e61751/docs/demos/papanda-ai-game-basic-20-enemy-patrol/index.html)

```text
1. 敵は横5マスの0から開始する。
2. 1回の時間更新で1マス進み、位置4で次の方向を左、位置0で次の方向を右へ変更する。
3. プレイヤー追跡やランダム移動は追加しない。
4. 位置と次に進む方向を表示する。
```

## 21. HPと無敵時間

[操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-21-health-shield/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/faa3aebb652524e1d170553104587fee50e61751/docs/demos/papanda-ai-game-basic-21-health-shield/index.html)

```text
1. 初期HP3。
2. 敵に触れたとき無敵時間が0ならHPを1減らし、無敵時間2にする。
3. 時間の更新で残り1ずつ減る。
4. 残りが1以上の接触は無視する。
5. 再挑戦でHP3、無敵時間0。
6. ここでは時間を手動で進め、実時間の秒数にはしない。
```

## 22. 得点ルール

[操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-22-score-rules/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/faa3aebb652524e1d170553104587fee50e61751/docs/demos/papanda-ai-game-basic-22-score-rules/index.html)

```text
1. 赤い宝石は1点。
2. 青い宝石は基本1点、ボーナス設定で5点にする。
3. 設定を切り替えてもすでに獲得した点数は変えない。
4. 次に取った宝石から新しい得点を加える。
5. 再挑戦で得点0、設定は基本へ戻す。
```

## 23. 難易度

[操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-23-difficulty/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/faa3aebb652524e1d170553104587fee50e61751/docs/demos/papanda-ai-game-basic-23-difficulty/index.html)

```text
1. 星3個で成功、1回の行動で1手消費する。
2. やさしい設定は5手、むずかしい設定は3手。
3. 星の取り方と必要な個数は同じ。
4. 設定変更で開始状態へ戻り、結果を比較する。
5. 同じ行動列で一方だけ成功する場合を示す。
```

## 24. 保存と復元

[操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-24-save-load/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/faa3aebb652524e1d170553104587fee50e61751/docs/demos/papanda-ai-game-basic-24-save-load/index.html)

```text
1. 星の個数をJSON形式の文字列として記録する。
2. 今回はページ内の変数に保存し、ブラウザーを閉じると消える教材にする。
3. ロード時に整数で0以上か確認し、不正なら今の点数を維持して失敗を表示する。
4. 個人情報や外部通信を入れない。
```

## 25. 画面幅

[操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-25-responsive/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/faa3aebb652524e1d170553104587fee50e61751/docs/demos/papanda-ai-game-basic-25-responsive/index.html)

```text
1. 操作部品は左・右・開始・再挑戦の4つを残す。
2. 想定横幅360未満なら1列、360以上なら2列で並べる。
3. 操作名を省略しない。
4. 横幅の比較教材を作り、実機の見え方は別の確認項目とする。
```

## 26. 色以外の目印

[操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-26-color-and-labels/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/faa3aebb652524e1d170553104587fee50e61751/docs/demos/papanda-ai-game-basic-26-color-and-labels/index.html)

```text
1. 成功は○と『成功』、失敗は×と『失敗』を表示する。
2. 色は追加の目印にする。
3. 色なしの比較表示でも結果を識別できるようにする。
4. 文字と背景の見やすさ、キーボードの選択枠、実際の端末での確認は別に記録する。
```

## 27. 不具合の再現

[操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-27-bug-replay/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/faa3aebb652524e1d170553104587fee50e61751/docs/demos/papanda-ai-game-basic-27-bug-replay/index.html)

```text
1. 開始→星を2回取る→再挑戦の順で再現する。
2. 期待は得点0、実際の不具合例は2。
3. 再挑戦に入ったときの得点初期化だけを直す。
4. 得点を増やす処理とゲームの見た目は維持する。
5. 同じ操作列で修正前後を確認する。
```

## 28. 機能追加

[操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-28-add-feature/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/faa3aebb652524e1d170553104587fee50e61751/docs/demos/papanda-ai-game-basic-28-add-feature/index.html)

```text
1. 星3個で終了するゲームに、完成時だけ光る見た目の演出を追加する。
2. 演出をオン・オフできる。
3. 星の個数、終了条件、再挑戦は変えない。
4. 両方で同じ星3回を実行して終了時の個数が一致するか調べる。
5. 音・通信は追加しない。
```

## 29. 版の比較

[操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-29-version-compare/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/faa3aebb652524e1d170553104587fee50e61751/docs/demos/papanda-ai-game-basic-29-version-compare/index.html)

```text
1. 変更前のゲームを別の版として保存する。
2. 今回は練習用に完成条件3を保存版、現在の条件2を作業版とする。
3. 両方を比較し、戻す操作では保存版の値だけを復元する。
4. 本物のGitの履歴や他のファイルは変更しない。
```

## 30. 画像で修正

[操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-30-visual-feedback/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/faa3aebb652524e1d170553104587fee50e61751/docs/demos/papanda-ai-game-basic-30-visual-feedback/index.html)

```text
1. 添付画像の左上にある得点の文字に主人公の絵が重なっています。
2. 得点を動かさず、主人公の絵の上端を55pxに変更して下へ移動してください。
3. 主人公のサイズ・得点の計算・背景・操作は変えない。
4. 修正前後を同じ画面幅で比較してください。
```

## 31. テストの範囲

[操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-31-test-vs-eyes/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/faa3aebb652524e1d170553104587fee50e61751/docs/demos/papanda-ai-game-basic-31-test-vs-eyes/index.html)

```text
1. 星を1回取れば1点という条件を検査する。
2. 意図的に2点になる例と、題名だけを変更した例を用意する。
3. 得点テストは前者を失敗、後者を成功と判定すること。
4. 題名の好みと画面の見やすさは人の確認欄に分ける。
```

## 32. 完成ゲーム

[操作デモ](https://papanda925.github.io/Daily-Code-Samples/demos/papanda-ai-game-basic-32-lighthouse-adventure/) · [HTML本体](https://github.com/papanda925/Daily-Code-Samples/blob/006894055e9e8674beab87cab407c23fc93653e2/docs/demos/papanda-ai-game-basic-32-lighthouse-adventure/index.html)

```text
1. 横5×縦4マスの灯台パンダゲーム。
2. 主人公は(0,0)。
3. 星を(1,0),(4,0),(3,3)、壁を(2,1)、危険を(2,2)、灯台を(4,3)に置く。
4. 上下左右で一マス、壁・範囲外は拒否。
5. 星は一度だけ獲得。
6. 危険に入るとHPを1減らす。
7. 星3個を集めて灯台へ入るとクリア。
8. HP0で終了。
9. 終了後は移動不能、再挑戦で初期化。
10. 外部通信なし。
```
