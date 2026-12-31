# 空き容量とinode不足を見分ける

[ライブ教材](https://papanda925.github.io/Daily-Code-Samples/demos/linux-df-inode-diagnosis-lab/)

架空の容量40GiB・管理枠1000を基に4ケースの違いを観察します。実ディスクの計測・書き込みは行いません。

- `test.cjs`：Node.jsの模擬DOMで設定変更と表示値を確認。実ブラウザー・スマートフォン表示は未確認。
- 実環境の確認：GNU Coreutilsの `df -h /tmp`、`df -i /tmp`。
- 出典：[GNU Coreutils公式マニュアル](https://www.gnu.org/software/coreutils/manual/coreutils.pdf#page=164)
