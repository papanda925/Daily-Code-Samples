"use strict";
// Promise.withResolvers() は promise と resolve/reject をまとめて返す。
// 処理を開始する関数と、完了を通知する関数を分離する教材。
const log = document.querySelector("#log");
const button = document.querySelector("#run");
const delayInput = document.querySelector("#delay");
const failInput = document.querySelector("#fail");
function append(message) {
  const line = document.createElement("li");
  line.textContent = message; // 入力値をHTMLとして解釈しない
  log.append(line);
}
async function run() {
  if(button.disabled)return;
  log.replaceChildren();
  const status=document.querySelector("#status");status.textContent="準備中";
  button.disabled = true;delayInput.disabled=true;failInput.disabled=true; // 二重実行による混乱を防ぐ
  let timer;
  try {
    if (typeof Promise.withResolvers !== "function") {
      throw new Error("このブラウザーはPromise.withResolvers()に未対応です");
    }
    const delay = Number(delayInput.value);
    if (delayInput.value.trim()==="" || !Number.isInteger(delay) || delay < 0 || delay > 3000) {
      throw new Error("待ち時間は0〜3000の整数を入力してください");
    }
    const willFail=failInput.checked;
    const { promise, resolve, reject } = Promise.withResolvers();
    append("1. Promise作成：まだ保留中");status.textContent="保留中（完了通知を待つ）";
    timer = setTimeout(() => {
      if (willFail) {
        append("2. rejectを呼び出し");
        reject(new Error("架空の処理が失敗しました"));
      } else {
        append("2. resolveを呼び出し");
        resolve("架空の処理が完了しました");
      }
    }, delay);
    // await はPromiseの確定まで待機し、失敗時はcatchへ進む。
    const result = await promise;
    append("3. 成功：" + result);status.textContent="成功（fulfilled）";
  } catch (error) {
    append("3. 失敗：" + error.message);status.textContent=timer===undefined?"開始できません":"失敗（rejected）";
  } finally {
    clearTimeout(timer); // 例外発生時もタイマーを後始末
    button.disabled = false;delayInput.disabled=false;failInput.disabled=false;
  }
}
button.addEventListener("click", run);
