const PORTAL_CONFIG = {
  publishedBase: "https://docs.google.com/spreadsheets/d/e/2PACX-1vRPfdr-4FdSCypU3KXOrp4ujj7zfY74wfY_Ya4-ZkauszV8TbnTqyOZgilPaMT1EDN3e4NkR8rL8-gg/pub?single=true&output=csv&gid=",
  sheets: { task: "1619194793", contact: "878488999", missing: "99671375", vocab: "737293884" },
  refreshMs: 30000
};

const sidebar = document.getElementById("sidebar");
const menuToggle = document.getElementById("menuToggle");
const contentPanel = document.getElementById("contentPanel");
const tabStage = document.getElementById("tabStage");
const viewSelect = document.getElementById("viewSelect");
const viewSyncBadge = document.getElementById("viewSyncBadge");
const viewSyncText = document.getElementById("viewSyncText");
const whiteboardToggle = document.getElementById("whiteboardToggle");
const fullscreenToggle = document.getElementById("fullscreenToggle");
const whiteboardPanel = document.getElementById("whiteboardPanel");
const whiteboardStage = document.getElementById("whiteboardStage");
const whiteboardCanvas = document.getElementById("whiteboardCanvas");
const wbUndo = document.getElementById("wbUndo");
const wbClear = document.getElementById("wbClear");
const wbClose = document.getElementById("wbClose");
const pages = document.querySelectorAll(".tab-page");
const sidebarOverlay = document.getElementById("sidebarOverlay");
const qrModal = document.getElementById("qrModal");
const qrImage = document.getElementById("qrImage");
const qrDirectLink = document.getElementById("qrDirectLink");
const qrClose = document.getElementById("qrClose");
const playAllWords = document.getElementById("playAllWords");
const prevWordWeek = document.getElementById("prevWordWeek");
const nextWordWeek = document.getElementById("nextWordWeek");
const imageModal = document.getElementById("imageModal");
const imageClose = document.getElementById("imageClose");
const taskImage = document.getElementById("taskImage");
const imageError = document.getElementById("imageError");
const imageDirectLink = document.getElementById("imageDirectLink");
const classroomLink = document.getElementById("classroomLink");
const passwordModal = document.getElementById("passwordModal");
const passwordForm = document.getElementById("passwordForm");
const classroomPassword = document.getElementById("classroomPassword");
const passwordError = document.getElementById("passwordError");
const passwordClose = document.getElementById("passwordClose");
const passwordToggle = document.getElementById("passwordToggle");
const fortuneOpen = document.getElementById("fortuneOpen");
const fortuneModal = document.getElementById("fortuneModal");
const fortuneClose = document.getElementById("fortuneClose");
const fortuneFrame = document.getElementById("fortuneFrame");
if (window.lucide) lucide.createIcons();

let playingAllWords = false;
let cancelWordSequence = false;
let weeklyWordGroups = [];
let viewedWordWeekIndex = -1;
const CLASSROOM_ACCESS_KEY = "speduClassroomAccess";
const CLASSROOM_PASSWORD_HASH = "4a081bff0bf93d06ee54ff45353e8b65bce23522ae6a45769f5968ff5956356e";
const QUICK_CONTACT_KEY = "speduContactQuickSelectionsV1";
const NO_HOMEWORK = "今天沒作業 (≧▽≦)";
const HOMEWORK_IDS = ["homework1", "homework2", "homework3"];
const QUICK_OPTIONS = {
  class: [
    "L1 單字", "L1 課文", "L2 單字", "L2 課文", "L3 單字", "L3 課文",
    "L4 單字", "L4 課文", "L5 單字", "L5 課文", "L6 單字", "L6 課文",
    "文法講義", "段考訂正與檢討", "段考複習", "節慶文化", "多元評量", "閱讀測驗", "聽力理解"
  ],
  homework: ["考卷訂正與簽名", "單字講義", "課文翻譯講義", "文法講義", "1200 單字", NO_HOMEWORK],
  message: [
    "🚨 我會記得帶課本。", "🚨 我會記得帶講義。", "🚨 我會記得帶聯絡簿。", "🚨 我會記得請家長簽名。",
    "🚨 我會記得請導師簽名。", "🚨 我上課會保持安靜。", "L夾內的通知單簽名。"
  ]
};
const quickSelections = loadQuickSelections();

function loadQuickSelections() {
  const blank = { class1: "", class2: "", class3: "", homework1: "", homework2: "", homework3: "", message1: "", message2: "", message3: "" };
  try {
    const saved = JSON.parse(localStorage.getItem(QUICK_CONTACT_KEY) || "{}");
    Object.keys(blank).forEach(key => {
      const group = key.replace(/\d$/, "");
      if (QUICK_OPTIONS[group].includes(saved[key])) blank[key] = saved[key];
    });
  } catch(error) {
    console.warn("聯絡簿快捷選單的本機資料無法讀取，已改用空白狀態。", error);
  }
  const noHomeworkKey = HOMEWORK_IDS.find(key => blank[key] === NO_HOMEWORK);
  if (noHomeworkKey) HOMEWORK_IDS.forEach(key => { if (key !== noHomeworkKey) blank[key] = ""; });
  return blank;
}

function saveQuickSelections() {
  try {
    localStorage.setItem(QUICK_CONTACT_KEY, JSON.stringify(quickSelections));
  } catch(error) {
    console.warn("聯絡簿快捷選單無法儲存在此瀏覽器。", error);
  }
}

function closeQuickMenus(exceptPicker) {
  document.querySelectorAll(".quick-picker").forEach(picker => {
    if (picker === exceptPicker) return;
    picker.querySelector(".quick-trigger")?.setAttribute("aria-expanded", "false");
    const menu = picker.querySelector(".quick-menu");
    if (menu) menu.hidden = true;
  });
}

function updateHomeworkCloudVisibility() {
  const hideCloud = HOMEWORK_IDS.some(id => quickSelections[id] === NO_HOMEWORK);
  document.getElementById("homeworkContent")?.classList.toggle("is-quick-hidden", hideCloud);
}

function renderQuickPicker(id) {
  const picker = document.querySelector(`.quick-picker[data-quick-id="${id}"]`);
  if (!picker) return;
  const value = quickSelections[id];
  const trigger = picker.querySelector(".quick-trigger");
  trigger.querySelector("span").textContent = value || "-";
  trigger.title = value;
  picker.querySelectorAll(".quick-option").forEach(option => {
    option.setAttribute("aria-selected", String(option.dataset.value === value));
  });
}

function setQuickSelection(id, value) {
  const group = id.replace(/\d$/, "");
  if (group === "homework") {
    HOMEWORK_IDS.filter(otherId => otherId !== id).forEach(otherId => {
      if (value === NO_HOMEWORK || (value && quickSelections[otherId] === NO_HOMEWORK)) {
        quickSelections[otherId] = "";
        renderQuickPicker(otherId);
      }
    });
  }
  quickSelections[id] = value;
  renderQuickPicker(id);
  updateHomeworkCloudVisibility();
  saveQuickSelections();
}

function buildQuickPickers() {
  document.querySelectorAll("[data-quick-group]").forEach(stack => {
    const group = stack.dataset.quickGroup;
    const groupName = group === "class" ? "上課內容" : group === "homework" ? "回家作業" : "親師交流";
    for (let number = 1; number <= 3; number++) {
      const id = `${group}${number}`;
      const picker = document.createElement("div");
      picker.className = "quick-picker";
      picker.dataset.quickId = id;
      picker.innerHTML = `<button class="quick-trigger" type="button" aria-haspopup="listbox" aria-expanded="false" aria-controls="${id}Menu" aria-label="${groupName}快捷選單 ${number}"><span>-</span></button><div class="quick-menu" id="${id}Menu" role="listbox" aria-label="${groupName}快捷選單 ${number}" hidden></div>`;
      const menu = picker.querySelector(".quick-menu");
      ["", ...QUICK_OPTIONS[group]].forEach(value => {
        const option = document.createElement("button");
        option.className = "quick-option";
        option.type = "button";
        option.setAttribute("role", "option");
        option.dataset.value = value;
        option.textContent = value || "-";
        menu.appendChild(option);
      });
      stack.appendChild(picker);
      renderQuickPicker(id);
    }
  });
  updateHomeworkCloudVisibility();
}

buildQuickPickers();

document.addEventListener("click", event => {
  const option = event.target.closest(".quick-option");
  if (option) {
    const picker = option.closest(".quick-picker");
    setQuickSelection(picker.dataset.quickId, option.dataset.value);
    closeQuickMenus();
    picker.querySelector(".quick-trigger").focus();
    return;
  }
  const trigger = event.target.closest(".quick-trigger");
  if (trigger) {
    const picker = trigger.closest(".quick-picker");
    const menu = picker.querySelector(".quick-menu");
    const willOpen = menu.hidden;
    closeQuickMenus(willOpen ? picker : null);
    menu.hidden = !willOpen;
    trigger.setAttribute("aria-expanded", String(willOpen));
    return;
  }
  closeQuickMenus();
});

document.addEventListener("keydown", event => {
  const trigger = event.target.closest(".quick-trigger");
  if (trigger && event.key === "Escape" && trigger.getAttribute("aria-expanded") === "true") {
    event.preventDefault();
    closeQuickMenus();
    return;
  }
  if (trigger && ["ArrowDown", "ArrowUp"].includes(event.key)) {
    event.preventDefault();
    const picker = trigger.closest(".quick-picker");
    const menu = picker.querySelector(".quick-menu");
    closeQuickMenus(picker);
    menu.hidden = false;
    trigger.setAttribute("aria-expanded", "true");
    const options = [...menu.querySelectorAll(".quick-option")];
    (event.key === "ArrowDown" ? options[0] : options.at(-1))?.focus();
    return;
  }
  const option = event.target.closest(".quick-option");
  if (!option) return;
  const options = [...option.parentElement.querySelectorAll(".quick-option")];
  const index = options.indexOf(option);
  if (["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) {
    event.preventDefault();
    const nextIndex = event.key === "Home" ? 0 : event.key === "End" ? options.length - 1 : (index + (event.key === "ArrowDown" ? 1 : -1) + options.length) % options.length;
    options[nextIndex].focus();
  } else if (event.key === "Escape") {
    event.preventDefault();
    const picker = option.closest(".quick-picker");
    closeQuickMenus();
    picker.querySelector(".quick-trigger").focus();
  }
});

function openFortuneModal() {
  if (!fortuneFrame.src) fortuneFrame.src = fortuneFrame.dataset.src;
  fortuneModal.hidden = false;
  document.body.classList.add("modal-open");
  fortuneClose.focus();
}

function closeFortuneModal() {
  fortuneModal.hidden = true;
  document.body.classList.remove("modal-open");
  fortuneOpen.focus();
}

fortuneOpen.addEventListener("click", openFortuneModal);
fortuneClose.addEventListener("click", closeFortuneModal);
fortuneModal.addEventListener("click", event => { if (event.target === fortuneModal) closeFortuneModal(); });
document.addEventListener("keydown", event => { if (event.key === "Escape" && !fortuneModal.hidden) closeFortuneModal(); });

async function hashPassword(value) {
  const data = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return [...new Uint8Array(digest)].map(byte => byte.toString(16).padStart(2, "0")).join("");
}

function openPasswordModal() {
  passwordForm.reset();
  passwordError.hidden = true;
  passwordModal.hidden = false;
  document.body.classList.add("modal-open");
  requestAnimationFrame(() => classroomPassword.focus());
}

function closePasswordModal() {
  passwordModal.hidden = true;
  passwordForm.reset();
  passwordError.hidden = true;
  document.body.classList.remove("modal-open");
  classroomLink.focus();
}

classroomLink.addEventListener("click", event => {
  if (sessionStorage.getItem(CLASSROOM_ACCESS_KEY) === "granted") return;
  event.preventDefault();
  openPasswordModal();
});

passwordForm.addEventListener("submit", async event => {
  event.preventDefault();
  const submittedHash = await hashPassword(classroomPassword.value);
  if (submittedHash !== CLASSROOM_PASSWORD_HASH) {
    passwordError.hidden = false;
    classroomPassword.select();
    return;
  }
  sessionStorage.setItem(CLASSROOM_ACCESS_KEY, "granted");
  window.location.assign(classroomLink.href);
});

passwordToggle.addEventListener("click", () => {
  const showing = classroomPassword.type === "text";
  classroomPassword.type = showing ? "password" : "text";
  passwordToggle.setAttribute("aria-label", showing ? "顯示密碼" : "隱藏密碼");
  passwordToggle.setAttribute("aria-pressed", String(!showing));
  passwordToggle.innerHTML = `<i data-lucide="${showing ? "eye" : "eye-off"}"></i>`;
  if (window.lucide) lucide.createIcons();
  classroomPassword.focus();
});

passwordClose.addEventListener("click", closePasswordModal);
passwordModal.addEventListener("click", event => {
  if (event.target === passwordModal) closePasswordModal();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !passwordModal.hidden) closePasswordModal();
});

function speakSingleWord(word, button) {
  if (!("speechSynthesis" in window) || !word) return Promise.resolve();
  speechSynthesis.cancel();
  document.querySelectorAll(".word-button.speaking").forEach(item => item.classList.remove("speaking"));
  button?.classList.add("speaking");
  return new Promise(resolve => {
    const utterance = new SpeechSynthesisUtterance(word);
    utterance.lang = "en-US";
    utterance.rate = 0.78;
    utterance.onend = utterance.onerror = () => { button?.classList.remove("speaking"); resolve(); };
    speechSynthesis.speak(utterance);
  });
}

async function playWordSequence() {
  if (playingAllWords) {
    stopWordPlayback();
    return;
  }
  const buttons = [...document.querySelectorAll(".word-button")];
  if (!buttons.length) return;
  playingAllWords = true;
  cancelWordSequence = false;
  playAllWords.classList.add("playing");
  playAllWords.setAttribute("aria-label", "停止播放");
  playAllWords.title = "停止播放";
  for (const button of buttons) {
    if (cancelWordSequence) break;
    await speakSingleWord(button.dataset.word, button);
    if (!cancelWordSequence) await new Promise(resolve => setTimeout(resolve, 650));
  }
  playingAllWords = false;
  playAllWords.classList.remove("playing");
  playAllWords.setAttribute("aria-label", "播放目前單字");
  playAllWords.title = "播放目前單字";
}

function stopWordPlayback() {
  cancelWordSequence = true;
  playingAllWords = false;
  if ("speechSynthesis" in window) speechSynthesis.cancel();
  document.querySelectorAll(".word-button.speaking").forEach(item => item.classList.remove("speaking"));
  playAllWords.classList.remove("playing");
  playAllWords.setAttribute("aria-label", "播放目前單字");
  playAllWords.title = "播放目前單字";
}

playAllWords.addEventListener("click", playWordSequence);

function setMobileSidebar(open) {
  sidebar.classList.toggle("mobile-open", open);
  sidebarOverlay.hidden = !open;
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "關閉選單" : "開啟選單");
}

menuToggle.addEventListener("click", () => {
  if (window.innerWidth <= 760) setMobileSidebar(!sidebar.classList.contains("mobile-open"));
  else sidebar.classList.toggle("collapsed");
});
sidebarOverlay.addEventListener("click", () => setMobileSidebar(false));
sidebar.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  if (window.innerWidth <= 760) setMobileSidebar(false);
}));

let activeTab = viewSelect ? viewSelect.value : "contact";
let whiteboardOpen = false;
const syncState = { task: "loading", contact: "loading", missing: "loading" };
const hasSynced = { task: false, contact: false, missing: false };

function updateViewSyncBadge() {
  if (!viewSyncBadge || !viewSyncText) return;
  const state = syncState[activeTab] || "loading";
  viewSyncBadge.classList.remove("loading", "error");
  if (state === "loading") {
    viewSyncBadge.classList.add("loading");
    viewSyncText.textContent = "更新中";
    viewSyncBadge.title = "資料更新中";
  } else if (state === "error") {
    viewSyncBadge.classList.add("error");
    viewSyncText.textContent = "讀取失敗";
    viewSyncBadge.title = "資料讀取失敗，保留上次成功資料";
  } else {
    viewSyncText.textContent = "已同步";
    viewSyncBadge.title = "資料已同步";
  }
}

function switchTab(tabId) {
  if (!document.getElementById(tabId)) return;
  activeTab = tabId;
  if (viewSelect && viewSelect.value !== tabId) viewSelect.value = tabId;
  pages.forEach(page => page.classList.toggle("active", page.id === tabId));
  if (whiteboardOpen) setWhiteboardOpen(false);
  updateViewSyncBadge();
}

if (viewSelect) {
  viewSelect.addEventListener("change", () => switchTab(viewSelect.value));
}

let usedNativeFullscreen = false;
let nativeFsEnteredAt = 0;

function isContentFullscreen() {
  const nativeEl = document.fullscreenElement || document.webkitFullscreenElement;
  return nativeEl === contentPanel || contentPanel.classList.contains("is-fullscreen");
}

function syncFullscreenButton() {
  if (!fullscreenToggle) return;
  const active = isContentFullscreen();
  fullscreenToggle.classList.toggle("active", active);
  fullscreenToggle.setAttribute("aria-pressed", String(active));
  fullscreenToggle.title = active ? "退出全螢幕" : "中央內容區全螢幕";
  fullscreenToggle.innerHTML = `<i data-lucide="${active ? "minimize-2" : "maximize-2"}" aria-hidden="true"></i><span>${active ? "退出全螢幕" : "全螢幕"}</span>`;
  if (window.lucide) lucide.createIcons();
  if (whiteboardOpen) requestAnimationFrame(resizeWhiteboardCanvas);
}

function exitContentFullscreenState() {
  usedNativeFullscreen = false;
  contentPanel.classList.remove("is-fullscreen");
  document.body.classList.remove("panel-fullscreen-open");
  restoreModalHost(qrModal);
  restoreModalHost(imageModal);
  syncFullscreenButton();
}

async function toggleContentFullscreen() {
  if (!contentPanel) return;
  const nativeEl = document.fullscreenElement || document.webkitFullscreenElement;
  if (nativeEl === contentPanel || contentPanel.classList.contains("is-fullscreen")) {
    exitContentFullscreenState();
    if (nativeEl === contentPanel) {
      try {
        await (document.exitFullscreen?.() || document.webkitExitFullscreen?.());
      } catch (_) {}
    }
    return;
  }
  usedNativeFullscreen = false;
  contentPanel.classList.add("is-fullscreen");
  document.body.classList.add("panel-fullscreen-open");
  syncFullscreenButton();

  const requestFs = contentPanel.requestFullscreen || contentPanel.webkitRequestFullscreen;
  const canUseNativeFs = Boolean(requestFs) && (document.fullscreenEnabled !== false) && (document.webkitFullscreenEnabled !== false);
  if (canUseNativeFs) {
    try {
      const result = requestFs.call(contentPanel);
      if (result && typeof result.catch === "function") result.catch(() => {});
    } catch (_) {}
  }
}

if (fullscreenToggle) {
  fullscreenToggle.addEventListener("click", toggleContentFullscreen);
}

function handleNativeFullscreenChange() {
  const nativeEl = document.fullscreenElement || document.webkitFullscreenElement;
  if (nativeEl === contentPanel) {
    usedNativeFullscreen = true;
    nativeFsEnteredAt = Date.now();
    contentPanel.classList.add("is-fullscreen");
    syncFullscreenButton();
    return;
  }
  if (usedNativeFullscreen) {
    const elapsed = Date.now() - nativeFsEnteredAt;
    usedNativeFullscreen = false;
    if (elapsed >= 400) {
      exitContentFullscreenState();
    } else {
      document.body.classList.add("panel-fullscreen-open");
      syncFullscreenButton();
    }
  }
}

document.addEventListener("fullscreenchange", handleNativeFullscreenChange);
document.addEventListener("webkitfullscreenchange", handleNativeFullscreenChange);
document.addEventListener("keydown", event => {
  if (event.key !== "Escape") return;
  const nativeEl = document.fullscreenElement || document.webkitFullscreenElement;
  if (!nativeEl && contentPanel.classList.contains("is-fullscreen") && qrModal.hidden && imageModal.hidden && fortuneModal.hidden && passwordModal.hidden) {
    exitContentFullscreenState();
  }
});

function mountModalForFullscreen(modal) {
  const nativeEl = document.fullscreenElement || document.webkitFullscreenElement;
  if (nativeEl === contentPanel && modal.parentElement !== contentPanel) {
    contentPanel.appendChild(modal);
  }
}

function restoreModalHost(modal) {
  if (modal && modal.parentElement !== document.body) {
    document.body.appendChild(modal);
  }
}

/* ===== Classroom Whiteboard ===== */
const wbCtx = whiteboardCanvas ? whiteboardCanvas.getContext("2d") : null;
const wbStrokes = [];
let wbTool = "pen";
let wbColor = "#14213d";
let wbSize = 6;
let wbActiveStroke = null;
let wbPointerId = null;

function updateWhiteboardActionState() {
  const empty = wbStrokes.length === 0;
  if (wbUndo) wbUndo.disabled = empty;
  if (wbClear) wbClear.disabled = empty;
}

function drawStrokeOnContext(ctx, stroke) {
  const pts = stroke.points;
  if (!pts.length) return;
  ctx.save();
  ctx.globalCompositeOperation = stroke.tool === "eraser" ? "destination-out" : "source-over";
  ctx.strokeStyle = stroke.tool === "eraser" ? "rgba(0,0,0,1)" : stroke.color;
  ctx.fillStyle = stroke.tool === "eraser" ? "rgba(0,0,0,1)" : stroke.color;
  ctx.lineWidth = stroke.width;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  if (pts.length === 1) {
    ctx.beginPath();
    ctx.arc(pts[0].x, pts[0].y, stroke.width / 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    return;
  }
  ctx.beginPath();
  ctx.moveTo(pts[0].x, pts[0].y);
  for (let i = 1; i < pts.length - 1; i++) {
    const midX = (pts[i].x + pts[i + 1].x) / 2;
    const midY = (pts[i].y + pts[i + 1].y) / 2;
    ctx.quadraticCurveTo(pts[i].x, pts[i].y, midX, midY);
  }
  const last = pts[pts.length - 1];
  ctx.lineTo(last.x, last.y);
  ctx.stroke();
  ctx.restore();
}

function redrawWhiteboard() {
  if (!wbCtx || !whiteboardCanvas) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  wbCtx.save();
  wbCtx.setTransform(1, 0, 0, 1, 0, 0);
  wbCtx.clearRect(0, 0, whiteboardCanvas.width, whiteboardCanvas.height);
  wbCtx.scale(dpr, dpr);
  wbStrokes.forEach(stroke => drawStrokeOnContext(wbCtx, stroke));
  if (wbActiveStroke) drawStrokeOnContext(wbCtx, wbActiveStroke);
  wbCtx.restore();
}

function resizeWhiteboardCanvas() {
  if (!whiteboardStage || !whiteboardCanvas || whiteboardPanel.hidden) return;
  const rect = whiteboardStage.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const nextWidth = Math.round(rect.width * dpr);
  const nextHeight = Math.round(rect.height * dpr);
  if (whiteboardCanvas.width !== nextWidth || whiteboardCanvas.height !== nextHeight) {
    whiteboardCanvas.width = nextWidth;
    whiteboardCanvas.height = nextHeight;
  }
  redrawWhiteboard();
}

function setWhiteboardTool(tool) {
  wbTool = tool;
  document.querySelectorAll("[data-wb-tool]").forEach(btn => {
    const active = btn.dataset.wbTool === tool;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", String(active));
  });
  whiteboardStage?.classList.toggle("eraser-mode", tool === "eraser");
}

function setWhiteboardOpen(open) {
  whiteboardOpen = Boolean(open);
  if (whiteboardPanel) whiteboardPanel.hidden = !whiteboardOpen;
  tabStage?.classList.toggle("whiteboard-open", whiteboardOpen);
  if (whiteboardToggle) {
    whiteboardToggle.classList.toggle("active", whiteboardOpen);
    whiteboardToggle.setAttribute("aria-pressed", String(whiteboardOpen));
    whiteboardToggle.title = whiteboardOpen ? "關閉手寫板" : "開啟手寫板";
  }
  if (whiteboardOpen) {
    requestAnimationFrame(resizeWhiteboardCanvas);
  }
}

if (whiteboardToggle) {
  whiteboardToggle.addEventListener("click", () => setWhiteboardOpen(!whiteboardOpen));
}
if (wbClose) {
  wbClose.addEventListener("click", () => setWhiteboardOpen(false));
}
document.querySelectorAll("[data-wb-tool]").forEach(btn => {
  btn.addEventListener("click", () => setWhiteboardTool(btn.dataset.wbTool));
});
document.querySelectorAll("[data-wb-color]").forEach(btn => {
  btn.addEventListener("click", () => {
    wbColor = btn.dataset.wbColor;
    document.querySelectorAll("[data-wb-color]").forEach(item => {
      const active = item === btn;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    if (wbTool === "eraser") setWhiteboardTool("pen");
  });
});
document.querySelectorAll("[data-wb-size]").forEach(btn => {
  btn.addEventListener("click", () => {
    wbSize = Number(btn.dataset.wbSize) || 6;
    document.querySelectorAll("[data-wb-size]").forEach(item => {
      const active = item === btn;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });
  });
});
if (wbUndo) {
  wbUndo.addEventListener("click", () => {
    if (!wbStrokes.length) return;
    wbStrokes.pop();
    updateWhiteboardActionState();
    redrawWhiteboard();
  });
}
if (wbClear) {
  wbClear.addEventListener("click", () => {
    if (!wbStrokes.length) return;
    wbStrokes.length = 0;
    wbActiveStroke = null;
    updateWhiteboardActionState();
    redrawWhiteboard();
  });
}

if (whiteboardCanvas && wbCtx) {
  const getCanvasPoint = event => {
    const rect = whiteboardCanvas.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  };

  whiteboardCanvas.addEventListener("pointerdown", event => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    if (wbPointerId !== null) return;
    event.preventDefault();
    wbPointerId = event.pointerId;
    whiteboardCanvas.setPointerCapture?.(event.pointerId);
    const point = getCanvasPoint(event);
    wbActiveStroke = {
      tool: wbTool,
      color: wbColor,
      width: wbTool === "eraser" ? wbSize * 3.2 : wbSize,
      points: [point]
    };
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    wbCtx.save();
    wbCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawStrokeOnContext(wbCtx, wbActiveStroke);
    wbCtx.restore();
  });

  whiteboardCanvas.addEventListener("pointermove", event => {
    if (event.pointerId !== wbPointerId || !wbActiveStroke) return;
    event.preventDefault();
    const point = getCanvasPoint(event);
    const pts = wbActiveStroke.points;
    const prev = pts[pts.length - 1];
    if (Math.hypot(point.x - prev.x, point.y - prev.y) < 0.8) return;
    pts.push(point);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    wbCtx.save();
    wbCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    wbCtx.globalCompositeOperation = wbActiveStroke.tool === "eraser" ? "destination-out" : "source-over";
    wbCtx.strokeStyle = wbActiveStroke.tool === "eraser" ? "rgba(0,0,0,1)" : wbActiveStroke.color;
    wbCtx.lineWidth = wbActiveStroke.width;
    wbCtx.lineCap = "round";
    wbCtx.lineJoin = "round";
    wbCtx.beginPath();
    if (pts.length === 2) {
      wbCtx.moveTo(pts[0].x, pts[0].y);
      wbCtx.lineTo(pts[1].x, pts[1].y);
    } else {
      const p0 = pts[pts.length - 3];
      const p1 = pts[pts.length - 2];
      const p2 = pts[pts.length - 1];
      const mid1X = (p0.x + p1.x) / 2;
      const mid1Y = (p0.y + p1.y) / 2;
      const mid2X = (p1.x + p2.x) / 2;
      const mid2Y = (p1.y + p2.y) / 2;
      wbCtx.moveTo(mid1X, mid1Y);
      wbCtx.quadraticCurveTo(p1.x, p1.y, mid2X, mid2Y);
    }
    wbCtx.stroke();
    wbCtx.restore();
  });

  const finishStroke = event => {
    if (event.pointerId !== wbPointerId || !wbActiveStroke) return;
    wbStrokes.push(wbActiveStroke);
    wbActiveStroke = null;
    wbPointerId = null;
    updateWhiteboardActionState();
  };

  whiteboardCanvas.addEventListener("pointerup", finishStroke);
  whiteboardCanvas.addEventListener("pointercancel", finishStroke);
}

if (typeof ResizeObserver !== "undefined" && whiteboardStage) {
  new ResizeObserver(() => {
    if (whiteboardOpen) resizeWhiteboardCanvas();
  }).observe(whiteboardStage);
}
window.addEventListener("resize", () => {
  if (whiteboardOpen) resizeWhiteboardCanvas();
});
document.addEventListener("keydown", event => {
  if (!whiteboardOpen) return;
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "z") {
    event.preventDefault();
    if (wbStrokes.length) {
      wbStrokes.pop();
      updateWhiteboardActionState();
      redrawWhiteboard();
    }
  }
});

document.addEventListener("click", event => {
  const wordButton = event.target.closest(".word-button");
  if (wordButton) {
    stopWordPlayback();
    speakSingleWord(wordButton.dataset.word, wordButton);
    return;
  }
  const imageButton = event.target.closest(".image-show-btn");
  if (imageButton) {
    openImageModal(imageButton.dataset.imageUrl, imageButton.dataset.imageTitle);
    return;
  }
  const qrButton = event.target.closest(".qr-show-btn");
  if (!qrButton) return;
  const url = qrButton.dataset.qrUrl?.trim();
  if (!url || typeof QRCode === "undefined") return;
  qrImage.innerHTML = "";
  const qrSize = Math.min(420, Math.max(180, Math.floor(window.innerWidth * 0.82) - 32));
  new QRCode(qrImage, { text: url, width: qrSize, height: qrSize, colorDark: "#0b2f5f", colorLight: "#ffffff", correctLevel: QRCode.CorrectLevel.Q });
  qrDirectLink.href = url;
  mountModalForFullscreen(qrModal);
  qrModal.hidden = false;
  document.body.classList.add("modal-open");
  qrClose.focus();
});

function closeQrModal() {
  qrModal.hidden = true;
  qrImage.innerHTML = "";
  restoreModalHost(qrModal);
  document.body.classList.remove("modal-open");
}

qrClose.addEventListener("click", closeQrModal);
qrModal.addEventListener("click", event => { if (event.target === qrModal) closeQrModal(); });
document.addEventListener("keydown", event => { if (event.key === "Escape" && !qrModal.hidden) closeQrModal(); });

function getDisplayImageUrl(value) {
  try {
    const url = new URL(String(value || "").trim());
    if (!/^https?:$/.test(url.protocol)) return "";
    if (url.hostname === "drive.google.com") {
      const fileMatch = url.pathname.match(/\/file\/d\/([^/]+)/);
      const fileId = fileMatch?.[1] || url.searchParams.get("id");
      if (fileId) return `https://drive.google.com/thumbnail?id=${encodeURIComponent(fileId)}&sz=w1600`;
    }
    return url.href;
  } catch(error) {
    return "";
  }
}

function openImageModal(url, title) {
  const originalUrl = String(url || "").trim();
  const displayUrl = getDisplayImageUrl(originalUrl);
  if (!displayUrl) return;
  document.getElementById("imageModalTitle").textContent = title || "任務圖片";
  imageError.hidden = true;
  taskImage.hidden = false;
  taskImage.alt = title ? `${title}的圖片` : "任務圖片";
  taskImage.src = displayUrl;
  imageDirectLink.href = originalUrl;
  mountModalForFullscreen(imageModal);
  imageModal.hidden = false;
  document.body.classList.add("modal-open");
  imageClose.focus();
}

function closeImageModal() {
  imageModal.hidden = true;
  taskImage.removeAttribute("src");
  imageError.hidden = true;
  restoreModalHost(imageModal);
  document.body.classList.remove("modal-open");
}

taskImage.addEventListener("error", () => { taskImage.hidden = true; imageError.hidden = false; });
imageClose.addEventListener("click", closeImageModal);
imageModal.addEventListener("click", event => { if (event.target === imageModal) closeImageModal(); });
document.addEventListener("keydown", event => { if (event.key === "Escape" && !imageModal.hidden) closeImageModal(); });

const pad = n => String(n).padStart(2, "0");
const normalize = value => String(value ?? "").trim().replace(/\s+/g, "");
const truthy = value => ["true","1","yes","y","是","啟用","顯示","v","✓","☑","checked"].includes(normalize(value).toLowerCase());
const falsey = value => ["false","0","no","n","否","未交","×","☐","unchecked"].includes(normalize(value).toLowerCase());

function escapeHtml(value) {
  return String(value ?? "").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#039;");
}

function updateContactDate(now) {
  const portalDate = document.getElementById("portalDate");
  if (!portalDate) return;
  const weekdays = ["星期日","星期一","星期二","星期三","星期四","星期五","星期六"];
  portalDate.textContent = `${now.getFullYear()}年${now.getMonth()+1}月${now.getDate()}日（${weekdays[now.getDay()]}）`;
}

function updateClock() {
  const now = new Date(), h = now.getHours(), m = now.getMinutes(), s = now.getSeconds();
  document.getElementById("hourHand").style.transform = `translateX(-50%) rotate(${(h%12)*30+m*.5}deg)`;
  document.getElementById("minuteHand").style.transform = `translateX(-50%) rotate(${m*6+s*.1}deg)`;
  document.getElementById("secondHand").style.transform = `translateX(-50%) rotate(${s*6}deg)`;
  document.getElementById("digitalTime").textContent = `${h<12?"上午":"下午"} ${pad(h%12||12)}:${pad(m)}:${pad(s)}`;
  const weekdays = ["星期日","星期一","星期二","星期三","星期四","星期五","星期六"];
  document.getElementById("dateLine").textContent = `${now.getFullYear()} / ${pad(now.getMonth()+1)} / ${pad(now.getDate())}　${weekdays[now.getDay()]}`;
  updateContactDate(now);
}

function parseCsv(text) {
  const rows=[]; let row=[], cell="", quoted=false;
  for (let i=0;i<text.length;i++) {
    const char=text[i], next=text[i+1];
    if (char==='"' && quoted && next==='"') { cell+='"'; i++; }
    else if (char==='"') quoted=!quoted;
    else if (char==="," && !quoted) { row.push(cell); cell=""; }
    else if ((char==="\n"||char==="\r") && !quoted) {
      if(char==="\r"&&next==="\n")i++;
      row.push(cell); if(row.some(v=>String(v).trim()))rows.push(row); row=[]; cell="";
    } else cell+=char;
  }
  row.push(cell); if(row.some(v=>String(v).trim()))rows.push(row); return rows;
}

async function fetchSheet(gid) {
  const response = await fetch(`${PORTAL_CONFIG.publishedBase}${gid}&_=${Date.now()}`, {cache:"no-store"});
  if (!response.ok) throw new Error(`gid ${gid}: HTTP ${response.status}`);
  return parseCsv(await response.text());
}

function setConnection(state, text) {
  const dot=document.getElementById("onlineDot"), label=document.getElementById("connectionText");
  dot.classList.remove("offline","loading");
  if(state)dot.classList.add(state);
  label.textContent=text;
}

function setTabSync(key, state) {
  syncState[key] = state;
  updateViewSyncBadge();
  const values = Object.values(syncState);
  if (values.every(value => value === "success")) setConnection("", "資料已同步");
  else if (values.some(value => value === "loading")) setConnection("loading", "部分資料更新中");
  else setConnection("offline", "部分資料未同步");
}

function renderTasks(rows) {
  const headers=(rows[0]||[]).map(normalize);
  const col=name=>headers.indexOf(normalize(name));
  const enabled=col("啟用"), pinned=col("置頂"), title=col("主標題"), subtitle=col("補充說明"), reminder=col("提醒文字"), url=col("連結網址"), image=col("圖片網址");
  if (title < 0 || enabled < 0) throw new Error("今天任務欄位不完整");
  const tasks=rows.slice(1).map((row,order)=>({row,order,pinned:truthy(row[pinned])})).filter(item=>truthy(item.row[enabled])&&normalize(item.row[title]));
  tasks.sort((a,b)=>Number(b.pinned)-Number(a.pinned)||a.order-b.order);
  const list=document.getElementById("taskList");
  if (!tasks.length) {
    list.innerHTML='<div class="simple-page"><h2>今日尚未設定任務</h2><p>請在公告後台勾選要顯示的內容。</p></div>';
    return;
  }
  list.innerHTML=tasks.map((item,index)=>{
    const row=item.row, sub=normalize(row[subtitle]), note=normalize(row[reminder]), link=String(row[url]||"").trim(), imageUrl=String(row[image]||"").trim();
    const actionItems = [];
    if(link)actionItems.push(`<a class="task-link" href="${escapeHtml(link)}" target="_blank" rel="noopener">直接開啟</a><button class="qr-show-btn" type="button" data-qr-url="${escapeHtml(link)}">顯示 QR Code</button>`);
    if(imageUrl&&getDisplayImageUrl(imageUrl))actionItems.push(`<button class="image-show-btn" type="button" data-image-url="${escapeHtml(imageUrl)}" data-image-title="${escapeHtml(row[title])}"><i data-lucide="image"></i><span>查看圖片</span></button>`);
    const actions = actionItems.length ? `<div class="task-actions">${actionItems.join("")}</div>` : "";
    return `<article class="task-item${item.pinned?' pinned':''}"><div class="task-number"><span>${item.pinned?'📌':''}</span>${index+1}.</div><div><h2>${escapeHtml(row[title])}</h2>${sub?`<p>${escapeHtml(row[subtitle])}</p>`:''}${note?`<p class="task-reminder">提醒：${escapeHtml(row[reminder])}</p>`:''}${actions}</div></article>`;
  }).join("");
  if(window.lucide)lucide.createIcons();
}

function normalizeWeekLabel(value) {
  const text=String(value||"").trim();
  const match=text.match(/^(?:W|第)?\s*0*(\d+)\s*週?$/i);
  return match?`第${Number(match[1])}週`:text;
}

function weekSortValue(label) {
  const match=String(label).match(/(\d+)/);
  return match?Number(match[1]):Number.MAX_SAFE_INTEGER;
}

function renderViewedWordWeek() {
  const contactWeek=document.getElementById("contactWeek");
  const wordList=document.getElementById("wordList");
  const group=weeklyWordGroups[viewedWordWeekIndex];
  if(!group){contactWeek.textContent="";wordList.innerHTML="";prevWordWeek.disabled=true;nextWordWeek.disabled=true;return;}
  stopWordPlayback();
  contactWeek.textContent=group.label;
  wordList.innerHTML=group.words.map(item=>`<li><button class="word word-button" type="button" data-word="${escapeHtml(item.word)}">${escapeHtml(item.word)}</button><span>${escapeHtml(item.translation)}</span></li>`).join("");
  prevWordWeek.disabled=viewedWordWeekIndex<=0;
  nextWordWeek.disabled=viewedWordWeekIndex>=weeklyWordGroups.length-1;
}

function moveWordWeek(offset) {
  const nextIndex=viewedWordWeekIndex+offset;
  if(nextIndex<0||nextIndex>=weeklyWordGroups.length)return;
  viewedWordWeekIndex=nextIndex;
  renderViewedWordWeek();
}

prevWordWeek.addEventListener("click",()=>moveWordWeek(-1));
nextWordWeek.addEventListener("click",()=>moveWordWeek(1));

function renderContact(rows,vocabRows=[]) {
  const content=[],homework=[],messages=[];
  const headers=(rows[0]||[]).map(normalize);
  const termEnabled=headers.lastIndexOf(normalize("啟用"));
  const termColumn=headers.indexOf(normalize("學期別"));
  const weekColumn=headers.indexOf(normalize("目前週次"));
  const activeTerms=termEnabled>=0&&termColumn>=0&&weekColumn>=0
    ?rows.slice(1).filter(row=>truthy(row[termEnabled])&&normalize(row[termColumn])&&normalize(row[weekColumn])):[];
  const hasActiveTerm=activeTerms.length===1;
  const currentWeekLabel=hasActiveTerm?normalizeWeekLabel(activeTerms[0][weekColumn]):"";
  const currentTerm=hasActiveTerm?normalize(activeTerms[0][termColumn]):"";
  const previousViewedLabel=weeklyWordGroups[viewedWordWeekIndex]?.label;
  const wordMap=new Map();
  const currentWords=[];
  rows.slice(1).forEach(row=>{
    if(truthy(row[0])&&normalize(row[1]))content.push(row[1]);
    if(truthy(row[2])&&normalize(row[3]))homework.push(row[3]);
    if(truthy(row[4])&&normalize(row[5]))messages.push(row[5]);
    if(normalize(row[6]))currentWords.push({word:String(row[6]).trim(),translation:String(row[7]||"").trim()});
  });
  if(hasActiveTerm&&vocabRows.length){
    const vocabHeaders=(vocabRows[0]||[]).map(normalize);
    const vocabWeek=vocabHeaders.indexOf("週次"),vocabTerm=vocabHeaders.indexOf("學期");
    const wordColumns=vocabHeaders.map((header,index)=>({header,index})).filter(item=>/^單字\d+$/.test(item.header));
    vocabRows.slice(1).forEach(row=>{
      if(normalize(row[vocabTerm])!==currentTerm)return;
      const label=normalizeWeekLabel(row[vocabWeek]);
      if(!label)return;
      const words=wordColumns.map(({header,index})=>{
        const number=header.match(/\d+$/)?.[0];
        const translationColumn=vocabHeaders.indexOf(`中文${number}`);
        return {word:String(row[index]||"").trim(),translation:String(row[translationColumn]||"").trim()};
      }).filter(item=>item.word);
      if(words.length)wordMap.set(label,words);
    });
  }
  if(!wordMap.size&&currentWeekLabel&&currentWords.length)wordMap.set(currentWeekLabel,currentWords);
  const portalWeek=document.getElementById("portalWeek");
  if(portalWeek){
    portalWeek.textContent=currentWeekLabel;
    portalWeek.hidden=!currentWeekLabel;
  }
  const renderLines=items=>items.length?items.map(item=>`<p>✓ ${escapeHtml(item)}</p>`).join(""):"<p>-</p>";
  document.getElementById("classContent").innerHTML=renderLines(content);
  document.getElementById("homeworkContent").innerHTML=renderLines(homework);
  document.getElementById("teacherMessage").innerHTML=renderLines(messages);
  weeklyWordGroups=[...wordMap].map(([label,words])=>({label,words})).sort((a,b)=>weekSortValue(a.label)-weekSortValue(b.label)||a.label.localeCompare(b.label,"zh-Hant"));
  viewedWordWeekIndex=weeklyWordGroups.findIndex(group=>group.label===(previousViewedLabel||currentWeekLabel));
  if(viewedWordWeekIndex<0)viewedWordWeekIndex=weeklyWordGroups.findIndex(group=>group.label===currentWeekLabel);
  if(viewedWordWeekIndex<0&&weeklyWordGroups.length)viewedWordWeekIndex=0;
  const weeklyWordsCard=document.getElementById("weeklyWordsCard");
  weeklyWordsCard.hidden=!hasActiveTerm||weeklyWordGroups.length===0;
  if(!weeklyWordsCard.hidden)renderViewedWordWeek();
  else{document.getElementById("contactWeek").textContent="";document.getElementById("wordList").innerHTML="";prevWordWeek.disabled=true;nextWordWeek.disabled=true;}
}

function renderMissingError() {
  const countEl = document.getElementById("missingCount");
  if (countEl) {
    countEl.textContent = "讀取失敗";
    countEl.classList.add("is-error");
  }
  document.querySelectorAll(".grade-column .grade-list").forEach(list => {
    list.innerHTML = '<p class="missing-error">資料讀取失敗</p>';
  });
}

function renderMissing(rows) {
  if (!Array.isArray(rows) || rows.length < 2) throw new Error("未繳作業欄位不完整");
  const groups=rows[0]||[], names=rows[1]||[], students=[];
  for(let col=1;col<Math.max(groups.length,names.length);col++){
    const group=String(groups[col]||"").trim(), name=String(names[col]||"").trim();
    if(!group||!name)continue;
    const missing=[];
    for(let row=2;row<rows.length;row++){
      const assignment=String(rows[row][0]||"").trim(), value=rows[row][col];
      if(assignment&&falsey(value))missing.push(assignment);
    }
    if(missing.length)students.push({grade:group.charAt(0),group,name,missing});
  }
  const gradeNames={"一":"七年級","二":"八年級","三":"九年級"};
  const countEl=document.getElementById("missingCount");
  if(countEl){
    countEl.textContent=`${students.length} 人待補交`;
    countEl.classList.remove("is-error");
  }
  document.querySelectorAll(".grade-column").forEach(column=>{
    const grade=column.dataset.grade, gradeStudents=students.filter(item=>item.grade===grade), list=column.querySelector(".grade-list");
    column.querySelector("h3").textContent=gradeNames[grade];
    if(!gradeStudents.length){list.innerHTML="目前沒有缺交資料";return;}
    const groupOrder=[...new Set(gradeStudents.map(item=>item.group))];
    list.innerHTML=groupOrder.map(group=>`<div class="group-block"><div class="group-label">${escapeHtml(group)}</div>${gradeStudents.filter(item=>item.group===group).map(item=>`<article class="student-missing"><h4>${escapeHtml(item.name)}</h4><ul>${item.missing.map(work=>`<li>${escapeHtml(work)}</li>`).join("")}</ul></article>`).join("")}</div>`).join("");
  });
}

async function syncOneSheet(key, renderer) {
  setTabSync(key, "loading");
  try {
    const rows = await fetchSheet(PORTAL_CONFIG.sheets[key]);
    renderer(rows);
    hasSynced[key] = true;
    setTabSync(key, "success");
  } catch(error) {
    console.warn(`${key} 分頁同步失敗：`, error);
    if (key === "missing" && !hasSynced.missing) renderMissingError();
    setTabSync(key, "error");
  }
}

async function syncContactSheets() {
  setTabSync("contact","loading");
  const [contactResult,vocabResult]=await Promise.allSettled([
    fetchSheet(PORTAL_CONFIG.sheets.contact),
    fetchSheet(PORTAL_CONFIG.sheets.vocab)
  ]);
  if(contactResult.status!=="fulfilled"){
    console.warn("contact 分頁同步失敗：",contactResult.reason);
    setTabSync("contact","error");
    return;
  }
  if(vocabResult.status!=="fulfilled")console.warn("單字週次資料同步失敗，改用聯絡簿目前單字：",vocabResult.reason);
  try {
    renderContact(contactResult.value,vocabResult.status==="fulfilled"?vocabResult.value:[]);
    hasSynced.contact = true;
    setTabSync("contact","success");
  } catch(error) {
    console.warn("contact 分頁資料解析失敗：",error);
    setTabSync("contact","error");
  }
}

function loadAllSheets() {
  syncOneSheet("task", renderTasks);
  syncContactSheets();
  syncOneSheet("missing", renderMissing);
}

updateClock();
setInterval(updateClock,1000);
loadAllSheets();
setInterval(loadAllSheets,PORTAL_CONFIG.refreshMs);
