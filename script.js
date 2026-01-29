let seconds = 0;
let timer = null;

// 今日の日付を取得（例: 2026-01-29）
function getTodayKey() {
  const d = new Date();
  return d.toISOString().slice(0, 10);
}

const todayKey = getTodayKey();

// 保存されている全データを取得
let studyData = JSON.parse(localStorage.getItem("studyData")) || {};


// 今日の勉強時間を読み込む
if (studyData[todayKey]) {
  seconds = studyData[todayKey];
}

// 時間表示用関数
function formatTime(sec) {
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;

  return h + "時間" + m + "分" + s + "秒";
}

function displayHistory() {
  const list = document.getElementById("historyList");
  list.innerHTML = "";

  // 日付を新しい順に並べる
  const keys = Object.keys(studyData).sort().reverse();

  for (let key of keys) {
    const li = document.createElement("li");
    li.textContent = key + "： " + formatTime(studyData[key]);
    list.appendChild(li);
  }
}


function displayTime() {
  document.getElementById("time").textContent = formatTime(seconds);
  document.getElementById("todayTime").textContent = formatTime(seconds);
  document.getElementById("totalTime").textContent = formatTime(getTotalTime());
  displayHistory();
}


// 累計時間を計算
function getTotalTime() {
  let total = 0;
  for (let key in studyData) {
    total += studyData[key];
  }
  return total;
}

// 毎秒実行
function updateTime() {
  seconds++;

  // 今日のデータを保存
  studyData[todayKey] = seconds;
  localStorage.setItem("studyData", JSON.stringify(studyData));

  displayTime();
}

function startTimer() {
  if (timer === null) {
    timer = setInterval(updateTime, 1000);
  }
}

function stopTimer() {
  clearInterval(timer);
  timer = null;
}

function resetToday() {
  const result = confirm("今日の勉強時間だけリセットしますか？");

  if (!result) return;

  stopTimer();
  seconds = 0;

  delete studyData[todayKey];
  localStorage.setItem("studyData", JSON.stringify(studyData));

  displayTime();
}


function resetTimer() {
  const result = confirm("⚠️ 全部の勉強履歴を消しますか？");

  if (!result) {
    return; // キャンセルしたら何もしない
  }

  stopTimer();
  seconds = 0;

  // 全履歴削除
  studyData = {};
  localStorage.removeItem("studyData");

  displayTime();
}



function resetAllData() {
  if (confirm("全部の勉強履歴を消しますか？")) {
    localStorage.removeItem("studyData");
    studyData = {};
    seconds = 0;
    displayTime();
  }
}



document.getElementById("startBtn").addEventListener("click", startTimer);
document.getElementById("stopBtn").addEventListener("click", stopTimer);
document.getElementById("resetBtn").addEventListener("click", resetTimer);

const modal = document.getElementById("historyModal");
const historyBtn = document.getElementById("historyBtn");
const closeBtn = document.getElementById("closeBtn");

historyBtn.addEventListener("click", () => {
  displayHistory(); // 履歴更新
  modal.style.display = "flex";
});

closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

// 背景クリックで閉じる（おしゃれ機能）
modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});

// 初期表示
displayTime();
