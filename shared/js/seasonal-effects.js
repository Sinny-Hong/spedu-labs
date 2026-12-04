(() => {
  "use strict";

  // 節慶由 Google 試算表控制：M2 = TRUE/FALSE 開關，M3 = 節慶名稱（例如「感恩節」）。
  // 開關為 FALSE、讀取失敗或節慶不認得時，一律改播 Sinny 隨機角色。
  const CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vRPfdr-4FdSCypU3KXOrp4ujj7zfY74wfY_Ya4-ZkauszV8TbnTqyOZgilPaMT1EDN3e4NkR8rL8-gg/pub?single=true&output=csv&gid=878488999";
  const FETCH_TIMEOUT = 3500;
  const CACHE_MS = 15000;
  const FESTIVALS = Object.freeze({
    "萬聖節": "halloween", "感恩節": "thanksgiving", "聖誕節": "christmas",
    "元旦煙火": "new-year", "農曆新年": "lunar-new-year", "元宵節": "lantern",
    "情人節": "valentine", "復活節": "easter", "母親節": "mothers-day",
    "父親節": "fathers-day", "端午節": "dragon-boat", "中秋節": "mid-autumn",
    "教師節": "teachers-day", "生日快樂": "birthday"
  });
  // 還沒有專屬動畫的節慶，先用大表情符號頂著。
  const EMOJI_ONLY = Object.freeze({
    lantern: "🏮",
    valentine: "💝", easter: "🐣", "mothers-day": "💐", "fathers-day": "👔",
    "dragon-boat": "🐲", "mid-autumn": "🥮", "teachers-day": "📚", birthday: "🎂"
  });
  const STYLE_ID = "seasonal-effect-style";
  const LAYER_ID = "seasonal-effect-layer";
  const SINNY_LAYER_ID = "seasonal-sinny-layer";
  const TRIGGER_ID = "seasonalEffectTrigger";
  const CLEANUP_DELAY = 7200;
  const SINNY_DURATION = 3000;
  const sinnyBase = new URL("../../assets/sinny/", document.currentScript.src);
  let cleanupTimer = 0;
  let animationFrames = [];
  let sinnyTimer = 0;
  let sinnyRequest = 0;
  let previousSinny = "";
  let sinnyManifest;
  let sheetCache = null;

  function parseCsv(text) {
    const rows = [];
    let row = [], cell = "", quoted = false;
    for (let i = 0; i < text.length; i++) {
      const char = text[i], next = text[i + 1];
      if (char === '"' && quoted && next === '"') { cell += '"'; i++; }
      else if (char === '"') quoted = !quoted;
      else if (char === "," && !quoted) { row.push(cell); cell = ""; }
      else if ((char === "\n" || char === "\r") && !quoted) {
        if (char === "\r" && next === "\n") i++;
        row.push(cell); rows.push(row); row = []; cell = "";
      } else cell += char;
    }
    if (row.length > 0 || cell !== "" || !/[\r\n]$/.test(text)) { row.push(cell); rows.push(row); }
    return rows;
  }

  function sheetCell(rows, row, column) { return String(rows[row]?.[column] ?? "").trim(); }

  // 回傳要播的代號：節慶代號或 "sinny"
  function resolveSelected(rows) {
    const enabled = sheetCell(rows, 1, 12).toUpperCase() === "TRUE";   // M2
    const themeName = sheetCell(rows, 2, 12);                          // M3
    if (!enabled) return "sinny";
    let code = FESTIVALS[themeName] || "";
    for (let i = 1; i <= 14 && !code; i++) {                           // P2:Q15 對照表
      if (sheetCell(rows, i, 15) === themeName) code = sheetCell(rows, i, 16);
    }
    if (!code && Object.values(FESTIVALS).includes(themeName)) code = themeName;
    if (!code) console.warn(`節慶彩蛋：M3「${themeName || "空白"}」沒有對應節慶，改播 Sinny。`);
    return code || "sinny";
  }

  async function loadSelected() {
    if (sheetCache && Date.now() - sheetCache.at < CACHE_MS) return sheetCache.code;
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), FETCH_TIMEOUT);
    try {
      const response = await fetch(`${CSV_URL}&_=${Date.now()}`, { cache: "no-store", signal: controller.signal });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const rows = parseCsv((await response.text()).replace(/^\uFEFF/, ""));
      sheetCache = { code: resolveSelected(rows), at: Date.now() };
    } catch (error) {
      console.warn("節慶彩蛋：試算表讀取失敗，沿用上次結果或改播 Sinny。", error);
    } finally {
      window.clearTimeout(timer);
    }
    return sheetCache?.code || "sinny";
  }

  function installStyles() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = `
      .seasonal-card {
        grid-column: 3;
        grid-row: 2;
        color: #a95516;
        background: #fff0df;
      }
      .seasonal-card:hover { background: #ffe4c6; }
      .seasonal-card .widget-visual {
        display: grid;
        place-items: center;
        font-size: 30px;
        line-height: 1;
      }
      #${LAYER_ID} {
        position: fixed;
        inset: 0;
        z-index: 9999;
        width: 100vw;
        height: 100dvh;
        overflow: clip;
        pointer-events: none;
        contain: strict;
      }
      #${LAYER_ID} .halloween-emoji {
        position: absolute;
        left: 0;
        top: 0;
        display: grid;
        place-items: center;
        width: var(--effect-size);
        height: var(--effect-size);
        font-size: var(--effect-size);
        line-height: 1;
        user-select: none;
        will-change: transform, opacity;
        filter: drop-shadow(0 5px 4px rgba(41, 24, 19, .2));
      }
      #${LAYER_ID} .seasonal-banner {
        position: absolute;
        z-index: 4;
        top: 0;
        left: 50%;
        width: min(88vw, 720px);
        height: 88px;
        display: flex;
        justify-content: center;
        align-items: flex-start;
        gap: clamp(2px, .6vw, 7px);
        padding-top: 8px;
        transform: translateX(-50%);
        transform-origin: top center;
        animation: seasonal-banner-party 6.5s ease both;
      }
      #${LAYER_ID} .seasonal-banner::before {
        content: "";
        position: absolute;
        top: 9px;
        left: 2%;
        right: 2%;
        height: 3px;
        border-radius: 99px;
        background: #3d3156;
      }
      #${LAYER_ID} .seasonal-flag {
        position: relative;
        display: grid;
        place-items: start center;
        width: clamp(34px, 5.2vw, 54px);
        height: clamp(48px, 7vw, 68px);
        padding-top: 13px;
        color: #fff7dc;
        background: var(--flag-color);
        clip-path: polygon(0 0, 100% 0, 50% 100%);
        font: 900 clamp(14px, 2vw, 21px)/1 system-ui, sans-serif;
        text-shadow: 0 2px 1px rgba(33, 19, 42, .35);
        transform-origin: 50% 0;
        animation: seasonal-flag-sway 1.25s ease-in-out calc(var(--flag-index) * -.09s) infinite alternate;
      }
      #${LAYER_ID} .seasonal-giant-pumpkin {
        position: absolute;
        z-index: 0;
        left: 50%;
        top: 50%;
        width: min(56vw, 410px);
        height: min(56vw, 410px);
        display: grid;
        place-items: center;
        font-size: min(43vw, 330px);
        line-height: 1;
        opacity: 0;
        filter: saturate(.88);
        animation: seasonal-giant-pumpkin 4.8s cubic-bezier(.22,.74,.28,1) .35s both;
      }
      #${LAYER_ID} .seasonal-cameo { z-index: 3; }
      #${LAYER_ID} .seasonal-spider-line {
        position: absolute;
        z-index: 2;
        top: 0;
        width: 2px;
        height: 31vh;
        background: rgba(80, 75, 91, .6);
        transform-origin: top;
      }
      #${LAYER_ID} .turkey-train {
        position: absolute;
        z-index: 3;
        left: 0;
        bottom: var(--turkey-floor);
        display: flex;
        align-items: flex-end;
        will-change: transform;
      }
      #${LAYER_ID} .turkey-tow {
        display: flex;
        align-items: center;
        margin-bottom: calc(var(--turkey-size) * .3);
        transform-origin: right center;
        filter: drop-shadow(0 3px 3px rgba(70, 36, 12, .28));
        will-change: transform;
      }
      #${LAYER_ID} .turkey-banner {
        display: flex;
        align-items: center;
        justify-content: center;
        height: calc(var(--turkey-size) * .44);
        padding: 0 calc(var(--turkey-size) * .14) 0 calc(var(--turkey-size) * .24);
        border-block: 3px solid #d9822b;
        background: linear-gradient(#fff8e1, #ffe8b3);
        clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%, 6% 50%);
      }
      #${LAYER_ID} .turkey-banner span {
        font: 900 calc(var(--turkey-size) * .27)/1 "Fredoka", "Baloo 2", "Comic Sans MS", "Marker Felt", "Microsoft JhengHei", system-ui, sans-serif;
        color: var(--letter-color);
        animation: turkey-letter-bob .7s ease-in-out calc(var(--i) * -.08s) infinite alternate;
      }
      #${LAYER_ID} .turkey-rope {
        width: calc(var(--turkey-size) * .26);
        height: 3px;
        border-radius: 3px;
        background: #8d5524;
      }
      #${LAYER_ID} .turkey-bird {
        width: var(--turkey-size);
        height: calc(var(--turkey-size) * 1.03);
        transform-origin: 50% 100%;
        filter: drop-shadow(0 5px 4px rgba(70, 36, 12, .25));
        will-change: transform;
      }
      #${LAYER_ID} .turkey-svg { display: block; width: 100%; height: 100%; overflow: visible; }
      #${LAYER_ID} .turkey-wing {
        transform-box: fill-box;
        transform-origin: 50% 10%;
        animation: turkey-flap .26s ease-in-out infinite alternate;
      }
      #${LAYER_ID} .turkey-wing.right { animation-direction: alternate-reverse; }
      @keyframes turkey-letter-bob {
        from { transform: translateY(-3px) rotate(-3deg); }
        to { transform: translateY(3px) rotate(3deg); }
      }
      @keyframes turkey-flap {
        from { transform: rotate(-18deg); }
        to { transform: rotate(14deg); }
      }
      #${LAYER_ID} .xmas-snow { position: absolute; left: 0; top: 0; display: block; user-select: none; will-change: transform, opacity; }
      #${LAYER_ID} .xmas-flake { width: var(--s); height: var(--s); font-size: var(--s); line-height: 1; filter: drop-shadow(0 0 2px rgba(70, 130, 190, .55)); }
      #${LAYER_ID} .xmas-dot { width: var(--s); height: var(--s); border-radius: 50%; background: #fff; box-shadow: 0 0 4px 1px rgba(100, 160, 215, .75); }
      #${LAYER_ID} .xmas-ground {
        position: absolute; z-index: 2; left: -10vw; right: -10vw; bottom: -10px; height: 42px;
        border-radius: 50vw 50vw 0 0 / 42px 42px 0 0;
        background: linear-gradient(#fff, #e3effa);
        box-shadow: 0 -3px 8px rgba(110, 150, 195, .35);
        will-change: transform;
      }
      #${LAYER_ID} .xmas-figure { position: absolute; z-index: 3; bottom: var(--ground); transform-origin: 50% 100%; will-change: transform; }
      #${LAYER_ID} .xmas-svg { display: block; width: 100%; height: 100%; overflow: visible; }
      #${LAYER_ID} .xmas-orn { animation: xmas-twinkle 1.1s ease-in-out var(--d, 0s) infinite alternate; }
      #${LAYER_ID} .xmas-lights { animation: xmas-twinkle .7s ease-in-out infinite alternate; }
      #${LAYER_ID} .xmas-star { transform-box: fill-box; transform-origin: 50% 55%; animation: xmas-star-pulse 1.2s ease-in-out infinite alternate; }
      #${LAYER_ID} .xmas-arm { transform-box: view-box; transform-origin: 32px 62px; animation: xmas-wave .5s ease-in-out infinite alternate; }
      #${LAYER_ID} .xmas-bubble {
        position: absolute; left: 58%; top: -8%; z-index: 2; white-space: nowrap;
        padding: .28em .7em; border: 3px solid #d63031; border-radius: 16px; background: #fff; color: #d63031;
        font: 900 var(--bubble-size)/1.1 "Fredoka", "Baloo 2", "Comic Sans MS", "Marker Felt", "Microsoft JhengHei", system-ui, sans-serif;
        filter: drop-shadow(0 3px 3px rgba(70, 36, 12, .22));
        transform-origin: 0 100%;
      }
      #${LAYER_ID} .xmas-bubble::after {
        content: ""; position: absolute; left: 14%; bottom: -12px; width: 0; height: 0;
        border: 7px solid transparent; border-top: 9px solid #d63031; border-bottom: 0;
      }
      #${LAYER_ID} .xmas-string { position: absolute; z-index: 4; top: 0; left: 0; overflow: visible; will-change: transform; }
      #${LAYER_ID} .xmas-bulb { animation: xmas-twinkle .9s ease-in-out var(--d) infinite alternate; }
      @keyframes xmas-twinkle { from { opacity: .4; } to { opacity: 1; } }
      @keyframes xmas-star-pulse { from { transform: scale(.92) rotate(-5deg); } to { transform: scale(1.12) rotate(5deg); } }
      @keyframes xmas-wave { from { transform: rotate(-14deg); } to { transform: rotate(16deg); } }
      #${LAYER_ID} .ny-sky { position: absolute; inset: 0; background: linear-gradient(rgba(8, 14, 48, .9), rgba(35, 28, 82, .82)); }
      #${LAYER_ID} .ny-canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
      #${LAYER_ID} .ny-count, #${LAYER_ID} .ny-greeting {
        position: absolute; left: 0; right: 0; top: 50%; z-index: 2; opacity: 0; text-align: center;
        font-family: "Fredoka", "Baloo 2", "Comic Sans MS", "Marker Felt", "Microsoft JhengHei", system-ui, sans-serif;
        font-weight: 900; line-height: 1.1; color: #fff3b0; text-shadow: 0 0 18px rgba(255, 190, 60, .75), 0 4px 2px rgba(0, 0, 0, .4);
      }
      #${LAYER_ID} .ny-count b { display: block; font-size: min(42vw, 36vh, 280px); line-height: 1; }
      #${LAYER_ID} .ny-count span { display: block; font-size: min(13vw, 10vh, 76px); color: #fff; }
      #${LAYER_ID} .ny-greeting { font-size: min(12vw, 11vh, 88px); }
      #${LAYER_ID} .ny-greeting span { display: block; }
      #${LAYER_ID} .ny-greeting span:last-child { font-size: 1.5em; color: #fff; }
      #${LAYER_ID} .lny-stage {
        position: absolute; inset: 0; background: rgba(255, 244, 222, .88);
        font-family: "DFKai-SB", "BiauKai", "Kaiti TC", "TW-Kai", "Noto Serif TC", "PMingLiU", serif; font-weight: 900;
      }
      #${LAYER_ID} .lny-paper {
        position: absolute; display: flex; align-items: center; color: #ffe08a; background: #c8161d;
        border: 3px solid #e9b949; border-radius: 4px; font-size: var(--char); line-height: 1.12;
        box-shadow: 0 5px 10px rgba(110, 20, 10, .28); text-shadow: 0 2px 1px rgba(80, 0, 0, .45);
      }
      #${LAYER_ID} .lny-top { left: 50%; top: 2vh; transform: translateX(-50%); flex-direction: row-reverse; gap: .18em; padding: .1em .4em; white-space: nowrap; }
      #${LAYER_ID} .lny-side { top: var(--side-top); flex-direction: column; padding: .2em .14em; }
      #${LAYER_ID} .lny-side.first { right: var(--edge); }
      #${LAYER_ID} .lny-side.second { left: var(--edge); }
      #${LAYER_ID} .lny-cord { position: absolute; width: 3px; margin-left: -1.5px; background: #8a5a22; }
      #${LAYER_ID} .lny-cracker {
        position: absolute; width: calc(var(--char) * .24); height: calc(var(--char) * .62); border-radius: 4px;
        background: linear-gradient(90deg, #a90f16, #ef3b32 45%, #a90f16); border-block: 3px solid #f4c95d;
      }
      #${LAYER_ID} .lny-bit { position: absolute; left: 0; top: 0; display: block; }
      #${LAYER_ID} .lny-center {
        position: absolute; left: 50%; top: 52%; transform: translate(-50%, -50%);
        display: grid; justify-items: center; gap: calc(var(--char) * .25); width: max-content; max-width: var(--center-width);
      }
      #${LAYER_ID} .lny-spring {
        display: grid; place-items: center; width: var(--spring); height: var(--spring); margin: calc(var(--spring) * .2);
        background: #c8161d; border: 4px solid #e9b949; border-radius: 8px; opacity: 0;
      }
      #${LAYER_ID} .lny-spring span { color: #ffe08a; font-size: calc(var(--spring) * .72); line-height: 1; transform: rotate(-45deg); }
      #${LAYER_ID} .lny-greeting {
        color: #b3131a; text-align: center; opacity: 0; line-height: 1.15; font-size: min(7.4vw, 6.5vh, 54px);
        font-family: "Fredoka", "Baloo 2", "Comic Sans MS", "Marker Felt", "Microsoft JhengHei", system-ui, sans-serif;
      }
      #${LAYER_ID} .lny-sheep { font-size: calc(var(--spring) * .55); line-height: 1; opacity: 0; }
      @keyframes seasonal-banner-party {
        0% { transform: translate(-50%, -105%) rotate(-1deg); opacity: 0; }
        12% { transform: translate(-50%, 0) rotate(1deg); opacity: 1; }
        82% { transform: translate(-50%, 0) rotate(-1deg); opacity: 1; }
        100% { transform: translate(-50%, -105%) rotate(1deg); opacity: 0; }
      }
      @keyframes seasonal-flag-sway {
        from { transform: rotate(-4deg); }
        to { transform: rotate(4deg); }
      }
      @keyframes seasonal-giant-pumpkin {
        0% { transform: translate(-50%, -50%) scale(.18) rotate(-12deg); opacity: 0; }
        18% { transform: translate(-50%, -50%) scale(1.04) rotate(5deg); opacity: .19; }
        34% { transform: translate(-50%, -50%) scale(.96) rotate(-5deg); opacity: .17; }
        50% { transform: translate(-50%, -50%) scale(1) rotate(4deg); opacity: .17; }
        72% { transform: translate(-50%, -50%) scale(.98) rotate(-3deg); opacity: .14; }
        100% { transform: translate(-50%, -50%) scale(.55) rotate(8deg); opacity: 0; }
      }
      @media (max-width: 600px) {
        .seasonal-card .widget-visual { font-size: 27px; }
        #${LAYER_ID} .seasonal-banner { width: 96vw; height: 62px; gap: 1px; }
        #${LAYER_ID} .seasonal-flag { width: 31px; height: 44px; padding-top: 11px; font-size: 12px; }
        #${LAYER_ID} .seasonal-giant-pumpkin { width: 72vw; height: 72vw; font-size: 58vw; }
      }
      @media (prefers-reduced-motion: reduce) {
        #${LAYER_ID} { display: none !important; }
      }
      #${SINNY_LAYER_ID} {
        position: fixed;
        z-index: 9998;
        display: grid;
        place-items: center;
        pointer-events: none;
        background: transparent;
      }
      #${SINNY_LAYER_ID} img {
        display: block;
        max-width: 100%;
        max-height: 100%;
        width: auto;
        height: auto;
        object-fit: contain;
        border: 0;
        background: transparent;
        animation: seasonal-sinny-visit 3s ease-in-out both;
      }
      @keyframes seasonal-sinny-visit {
        0% { opacity: 0; transform: translateY(16px); }
        15%, 72% { opacity: 1; transform: translateY(0); }
        100% { opacity: 0; transform: translateY(-7px); }
      }
      @media (prefers-reduced-motion: reduce) {
        #${SINNY_LAYER_ID} img { animation: seasonal-sinny-fade 3s linear both; }
      }
      @keyframes seasonal-sinny-fade {
        0%, 100% { opacity: 0; }
        15%, 72% { opacity: 1; }
      }
    `;
    document.head.append(style);
  }

  function reducedMotion() {
    return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches === true;
  }

  function stop() {
    window.clearTimeout(cleanupTimer);
    cleanupTimer = 0;
    animationFrames.forEach(id => window.cancelAnimationFrame(id));
    animationFrames = [];
    document.getElementById(LAYER_ID)?.remove();
  }

  function makeEmoji(layer, emoji, size) {
    const item = document.createElement("span");
    item.className = "halloween-emoji";
    item.textContent = emoji;
    item.setAttribute("aria-hidden", "true");
    item.style.setProperty("--effect-size", `${size}px`);
    layer.append(item);
    return item;
  }

  function addBanner(layer) {
    const banner = document.createElement("div");
    banner.className = "seasonal-banner";
    const colors = ["#6b4185", "#f28a24", "#2e3447"];
    [..."HALLOWEEN"].forEach((letter, index) => {
      const flag = document.createElement("span");
      flag.className = "seasonal-flag";
      flag.textContent = letter;
      flag.style.setProperty("--flag-index", index);
      flag.style.setProperty("--flag-color", colors[index % colors.length]);
      banner.append(flag);
    });
    layer.append(banner);
  }

  function addGiantPumpkin(layer) {
    const pumpkin = document.createElement("div");
    pumpkin.className = "seasonal-giant-pumpkin";
    pumpkin.textContent = "🎃";
    pumpkin.setAttribute("aria-hidden", "true");
    layer.append(pumpkin);
  }

  function animatePumpkin(layer, direction, delay) {
    const compact = window.innerWidth <= 600;
    const size = compact ? 32 + Math.random() * 8 : 46 + Math.random() * 13;
    const startX = direction < 0
      ? window.innerWidth * (.28 + Math.random() * .12)
      : window.innerWidth * (.58 + Math.random() * .13);
    const pumpkin = makeEmoji(layer, "🎃", size);
    const floor = () => window.innerHeight - size - (compact ? 4 : 8);
    let x = startX;
    let y = -size - 10;
    let vx = direction * (55 + Math.random() * 35);
    let vy = 35 + Math.random() * 45;
    let rotation = Math.random() * 20 - 10;
    let bounces = 0;
    let rolling = false;
    let previous = 0;
    let startTime = 0;

    function frame(now) {
      if (!startTime) startTime = now + delay;
      if (now < startTime) {
        animationFrames.push(window.requestAnimationFrame(frame));
        return;
      }
      const dt = previous ? Math.min((now - previous) / 1000, .034) : 0;
      previous = now;

      if (!rolling) {
        vy += 1500 * dt;
        x += vx * dt;
        y += vy * dt;
        rotation += vx * dt * 1.05;
        if (y >= floor()) {
          y = floor();
          bounces += 1;
          if (bounces <= 3) {
            vy = -Math.max(120, Math.abs(vy) * (bounces === 1 ? .54 : .42));
            vx *= 1.12;
          } else {
            rolling = true;
            vy = 0;
          }
        }
      } else {
        vx += direction * 135 * dt;
        x += vx * dt;
        rotation += (vx / Math.max(size, 1)) * 58 * dt;
      }

      pumpkin.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${rotation}deg)`;
      if (x > -size * 2 && x < window.innerWidth + size * 2) {
        animationFrames.push(window.requestAnimationFrame(frame));
      } else {
        pumpkin.remove();
      }
    }

    animationFrames.push(window.requestAnimationFrame(frame));
  }

  function animateFlyer(layer) {
    const compact = window.innerWidth <= 600;
    const ghost = Math.random() < .35;
    const size = compact ? 34 + Math.random() * 7 : 47 + Math.random() * 15;
    const flyer = makeEmoji(layer, ghost ? "👻" : "🦇", size);
    const leftToRight = Math.random() < .5;
    const startX = leftToRight ? -size * 1.5 : window.innerWidth + size * .5;
    const finishX = leftToRight ? window.innerWidth + size * 1.5 : -size * 1.5;
    const startY = window.innerHeight * (.34 + Math.random() * .19);
    const finishY = window.innerHeight * (.08 + Math.random() * .16);
    const middleX = startX + (finishX - startX) * .48;
    const middleY = startY + (finishY - startY) * .43 + (ghost ? 16 : -12);
    const duration = ghost ? 5700 + Math.random() * 500 : 4200 + Math.random() * 650;
    const pauseStart = ghost ? .43 : .34;
    const pauseEnd = ghost ? .57 : .43;
    const flip = leftToRight ? 1 : -1;

    const animation = flyer.animate([
      { transform: `translate3d(${startX}px, ${startY}px, 0) scaleX(${flip}) rotate(-8deg)`, opacity: 0, offset: 0 },
      { opacity: 1, offset: .07 },
      { transform: `translate3d(${middleX}px, ${middleY}px, 0) scaleX(${flip}) rotate(5deg)`, opacity: 1, offset: pauseStart },
      { transform: `translate3d(${middleX + flip * 8}px, ${middleY - 5}px, 0) scaleX(${flip}) rotate(-3deg)`, opacity: 1, offset: pauseEnd },
      { transform: `translate3d(${finishX}px, ${finishY}px, 0) scaleX(${flip}) rotate(7deg)`, opacity: 0, offset: 1 }
    ], {
      duration,
      delay: 300 + Math.random() * 450,
      easing: ghost ? "cubic-bezier(.36,.08,.28,1)" : "cubic-bezier(.38,.02,.27,1)",
      fill: "both"
    });
    animation.addEventListener("finish", () => flyer.remove(), { once: true });
  }

  function animateCameo(layer) {
    const compact = window.innerWidth <= 600;
    const choice = Math.floor(Math.random() * 3);

    if (choice === 0) {
      const size = compact ? 30 : 43;
      const fromLeft = Math.random() < .5;
      const x = fromLeft ? window.innerWidth * .08 : window.innerWidth * .86;
      const line = document.createElement("span");
      line.className = "seasonal-spider-line";
      line.style.left = `${x + size / 2}px`;
      layer.append(line);
      const spider = makeEmoji(layer, "🕷️", size);
      spider.classList.add("seasonal-cameo");
      const dropY = window.innerHeight * (compact ? .22 : .28);
      line.animate([
        { transform: "scaleY(0)", opacity: 0 },
        { transform: "scaleY(1)", opacity: 1, offset: .3 },
        { transform: "scaleY(1)", opacity: 1, offset: .72 },
        { transform: "scaleY(0)", opacity: 0 }
      ], { duration: 3900, delay: 950, easing: "ease-in-out", fill: "both" });
      const motion = spider.animate([
        { transform: `translate3d(${x}px, ${-size * 1.2}px, 0) rotate(-7deg)`, opacity: 0 },
        { transform: `translate3d(${x}px, ${dropY}px, 0) rotate(6deg)`, opacity: 1, offset: .3 },
        { transform: `translate3d(${x + 4}px, ${dropY + 2}px, 0) rotate(-5deg)`, opacity: 1, offset: .58 },
        { transform: `translate3d(${x}px, ${dropY}px, 0) rotate(5deg)`, opacity: 1, offset: .72 },
        { transform: `translate3d(${x}px, ${-size * 1.2}px, 0) rotate(0deg)`, opacity: 0 }
      ], { duration: 3900, delay: 950, easing: "cubic-bezier(.42,0,.3,1)", fill: "both" });
      motion.addEventListener("finish", () => { spider.remove(); line.remove(); }, { once: true });
      return;
    }

    if (choice === 1) {
      const size = compact ? 38 : 54;
      const cat = makeEmoji(layer, "🐈‍⬛", size);
      cat.classList.add("seasonal-cameo");
      const leftToRight = Math.random() < .5;
      const startX = leftToRight ? -size * 1.5 : window.innerWidth + size;
      const finishX = leftToRight ? window.innerWidth + size : -size * 1.5;
      const y = window.innerHeight - size - (compact ? 3 : 8);
      const flip = leftToRight ? -1 : 1;
      const motion = cat.animate([
        { transform: `translate3d(${startX}px, ${y}px, 0) scaleX(${flip})`, opacity: 0 },
        { opacity: 1, offset: .08 },
        { transform: `translate3d(${window.innerWidth * (leftToRight ? .42 : .58)}px, ${y}px, 0) scaleX(${flip})`, opacity: 1, offset: .42 },
        { transform: `translate3d(${window.innerWidth * (leftToRight ? .46 : .54)}px, ${y - 3}px, 0) scaleX(${flip})`, opacity: 1, offset: .56 },
        { transform: `translate3d(${finishX}px, ${y}px, 0) scaleX(${flip})`, opacity: 0 }
      ], { duration: 4400, delay: 1050, easing: "cubic-bezier(.36,.08,.3,1)", fill: "both" });
      motion.addEventListener("finish", () => cat.remove(), { once: true });
      return;
    }

    const size = compact ? 42 : 58;
    const vampire = makeEmoji(layer, "🧛", size);
    vampire.classList.add("seasonal-cameo");
    const fromLeft = Math.random() < .5;
    const x = fromLeft ? 12 : window.innerWidth - size - 12;
    const hiddenY = window.innerHeight + size;
    const peekY = window.innerHeight - size * .82;
    const motion = vampire.animate([
      { transform: `translate3d(${x}px, ${hiddenY}px, 0) rotate(0deg)`, opacity: 0 },
      { transform: `translate3d(${x}px, ${peekY}px, 0) rotate(-5deg)`, opacity: 1, offset: .28 },
      { transform: `translate3d(${x + (fromLeft ? 7 : -7)}px, ${peekY}px, 0) rotate(5deg)`, opacity: 1, offset: .48 },
      { transform: `translate3d(${x}px, ${peekY}px, 0) rotate(-4deg)`, opacity: 1, offset: .7 },
      { transform: `translate3d(${x}px, ${hiddenY}px, 0) rotate(0deg)`, opacity: 0 }
    ], { duration: 3700, delay: 1250, easing: "cubic-bezier(.3,.7,.3,1)", fill: "both" });
    motion.addEventListener("finish", () => vampire.remove(), { once: true });
  }

  // ===== 感恩節：可愛火鸡拉著 Thanksgiving 布條蹦跳跑過 + 落葉 =====
  const TURKEY_SVG = `
    <svg class="turkey-svg" viewBox="0 0 120 124" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g>
        <g transform="rotate(-80 60 84)"><ellipse cx="60" cy="50" rx="11" ry="26" fill="#8e5a2b"/><ellipse cx="60" cy="47" rx="5.5" ry="16" fill="#b98550"/></g>
        <g transform="rotate(-53 60 84)"><ellipse cx="60" cy="50" rx="11" ry="26" fill="#c0392b"/><ellipse cx="60" cy="47" rx="5.5" ry="16" fill="#e8776b"/></g>
        <g transform="rotate(-27 60 84)"><ellipse cx="60" cy="50" rx="11" ry="26" fill="#e67e22"/><ellipse cx="60" cy="47" rx="5.5" ry="16" fill="#f5a962"/></g>
        <g transform="rotate(80 60 84)"><ellipse cx="60" cy="50" rx="11" ry="26" fill="#8e5a2b"/><ellipse cx="60" cy="47" rx="5.5" ry="16" fill="#b98550"/></g>
        <g transform="rotate(53 60 84)"><ellipse cx="60" cy="50" rx="11" ry="26" fill="#c0392b"/><ellipse cx="60" cy="47" rx="5.5" ry="16" fill="#e8776b"/></g>
        <g transform="rotate(27 60 84)"><ellipse cx="60" cy="50" rx="11" ry="26" fill="#e67e22"/><ellipse cx="60" cy="47" rx="5.5" ry="16" fill="#f5a962"/></g>
        <g><ellipse cx="60" cy="50" rx="11" ry="26" fill="#f1c40f"/><ellipse cx="60" cy="47" rx="5.5" ry="16" fill="#f9e27a"/></g>
      </g>
      <g fill="#e8a22b"><rect x="46" y="108" width="5" height="10" rx="2.5"/><rect x="69" y="108" width="5" height="10" rx="2.5"/>
        <ellipse cx="46" cy="119" rx="8" ry="3.4"/><ellipse cx="74" cy="119" rx="8" ry="3.4"/></g>
      <ellipse cx="60" cy="86" rx="30" ry="26" fill="#9c5a2a"/>
      <ellipse cx="60" cy="92" rx="20" ry="17" fill="#d39a5b"/>
      <ellipse class="turkey-wing" cx="31" cy="88" rx="9" ry="16" fill="#7a4520"/>
      <ellipse class="turkey-wing right" cx="89" cy="88" rx="9" ry="16" fill="#7a4520"/>
      <circle cx="60" cy="61" r="21" fill="#a8662f"/>
      <ellipse cx="53" cy="41" rx="3" ry="6" transform="rotate(-22 53 41)" fill="#6b3a1a"/>
      <ellipse cx="60" cy="39" rx="3" ry="7" fill="#6b3a1a"/>
      <ellipse cx="67" cy="41" rx="3" ry="6" transform="rotate(22 67 41)" fill="#6b3a1a"/>
      <ellipse cx="45" cy="66" rx="5" ry="3.4" fill="#ff9aa8" opacity=".65"/>
      <ellipse cx="75" cy="66" rx="5" ry="3.4" fill="#ff9aa8" opacity=".65"/>
      <circle cx="51" cy="57" r="6.5" fill="#fff"/><circle cx="69" cy="57" r="6.5" fill="#fff"/>
      <circle cx="52" cy="58" r="3.6" fill="#2b1a10"/><circle cx="68" cy="58" r="3.6" fill="#2b1a10"/>
      <circle cx="53.2" cy="56.4" r="1.3" fill="#fff"/><circle cx="69.2" cy="56.4" r="1.3" fill="#fff"/>
      <polygon points="54,64 66,64 60,73" fill="#f5a623"/>
      <path d="M57 72 Q60 86 63 72 Z" fill="#d63031"/>
    </svg>`;

  function addTurkeyTrain(layer) {
    const compact = window.innerWidth <= 600;
    const size = compact ? 82 : 124;
    const hopHeight = size * .42;
    const hopsPerSecond = compact ? 2.3 : 2;
    const duration = compact ? 5600 : 6600;
    const letterColors = ["#c0392b", "#e67e22", "#8e5a2b", "#d4a017"];
    const train = document.createElement("div");
    train.className = "turkey-train";
    train.style.setProperty("--turkey-size", `${size}px`);
    train.style.setProperty("--turkey-floor", `${compact ? 6 : 10}px`);
    const letters = [..."Thanksgiving"].map((letter, index) =>
      `<span style="--i:${index};--letter-color:${letterColors[index % letterColors.length]}">${letter}</span>`
    ).join("");
    train.innerHTML = `<div class="turkey-tow"><div class="turkey-banner">${letters}</div><span class="turkey-rope"></span></div>` +
      `<div class="turkey-bird">${TURKEY_SVG}</div>`;
    train.setAttribute("aria-hidden", "true");
    layer.append(train);

    const bird = train.querySelector(".turkey-bird");
    const tow = train.querySelector(".turkey-tow");
    const trainWidth = train.getBoundingClientRect().width || size * 3.8;
    const distance = window.innerWidth + trainWidth + 20;
    let startTime = 0;

    function frame(now) {
      if (!startTime) startTime = now;
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const phase = (elapsed / 1000) * hopsPerSecond * Math.PI;
      const lift = Math.abs(Math.sin(phase));
      const ground = Math.pow(1 - lift, 6);
      const lag = phase - 1.1;
      train.style.transform = `translate3d(${-trainWidth - 10 + distance * progress}px, 0, 0)`;
      bird.style.transform = `translateY(${-lift * hopHeight}px) rotate(${Math.cos(phase) * 5}deg) scale(${1 + .1 * ground}, ${1 - .13 * ground})`;
      tow.style.transform = `translateY(${-Math.abs(Math.sin(lag)) * hopHeight * .5}px) rotate(${Math.sin(lag) * -2.5}deg)`;
      if (progress < 1) animationFrames.push(window.requestAnimationFrame(frame));
      else train.remove();
    }
    animationFrames.push(window.requestAnimationFrame(frame));
  }

  function addFallingLeaves(layer) {
    const compact = window.innerWidth <= 600;
    const pool = ["🍁", "🍂", "🍂", "🍁", "🍃", "🌰", "🥧", "🌽"];
    const count = compact ? 12 : 18;
    const width = window.innerWidth;
    const height = window.innerHeight;
    for (let i = 0; i < count; i++) {
      const size = (compact ? 24 : 30) + Math.random() * (compact ? 10 : 16);
      const item = makeEmoji(layer, pool[Math.floor(Math.random() * pool.length)], size);
      const x = Math.random() * Math.max(1, width - size);
      const sway = (30 + Math.random() * 50) * (Math.random() < .5 ? -1 : 1);
      const spin = (Math.random() < .5 ? -1 : 1) * (120 + Math.random() * 220);
      item.style.opacity = "0";
      item.animate([
        { transform: `translate3d(${x}px, ${-size * 1.5}px, 0) rotate(0deg)`, opacity: 0 },
        { transform: `translate3d(${x + sway}px, ${height * .25}px, 0) rotate(${spin * .3}deg)`, opacity: 1, offset: .12 },
        { transform: `translate3d(${x - sway * .6}px, ${height * .55}px, 0) rotate(${spin * .6}deg)`, opacity: 1, offset: .5 },
        { transform: `translate3d(${x + sway * .8}px, ${height * .85}px, 0) rotate(${spin * .85}deg)`, opacity: 1, offset: .82 },
        { transform: `translate3d(${x}px, ${height - size}px, 0) rotate(${spin}deg)`, opacity: 0 }
      ], { duration: 3600 + Math.random() * 1400, delay: Math.random() * 1800, easing: "ease-in-out", fill: "both" });
    }
  }

  function makeLayer(lifetime = CLEANUP_DELAY) {
    stop();
    const layer = document.createElement("div");
    layer.id = LAYER_ID;
    layer.setAttribute("aria-hidden", "true");
    document.body.append(layer);
    cleanupTimer = window.setTimeout(stop, lifetime);
    return layer;
  }

  function playThanksgiving() {
    const layer = makeLayer();
    addFallingLeaves(layer);
    addTurkeyTrain(layer);
    return true;
  }

  // 還沒有專屬動畫的節慶：中央放一個大表情符號，浮現後淡出。
  function playEmoji(emoji) {
    const layer = makeLayer();
    const size = Math.min(window.innerWidth * .42, 220);
    const item = makeEmoji(layer, emoji, size);
    const x = (window.innerWidth - size) / 2;
    const y = (window.innerHeight - size) / 2;
    item.animate([
      { transform: `translate3d(${x}px, ${y + 24}px, 0) scale(.5)`, opacity: 0 },
      { transform: `translate3d(${x}px, ${y}px, 0) scale(1.05)`, opacity: 1, offset: .3 },
      { transform: `translate3d(${x}px, ${y}px, 0) scale(1)`, opacity: 1, offset: .7 },
      { transform: `translate3d(${x}px, ${y - 16}px, 0) scale(.7)`, opacity: 0 }
    ], { duration: 3200, easing: "ease-in-out", fill: "both" });
    return true;
  }

  function playHalloween() {
    const layer = makeLayer();
    addBanner(layer);
    addGiantPumpkin(layer);
    animatePumpkin(layer, -1, 0);
    animatePumpkin(layer, 1, 180 + Math.random() * 160);
    animateFlyer(layer);
    animateCameo(layer);
    return true;
  }

  // ===== 聖誕節：雪人 + 聖誕樹 + 禮物 + 飄雪 + 頂端燈串 =====
  function starPoints(cx, cy, outer, inner) {
    const points = [];
    for (let i = 0; i < 10; i++) {
      const radius = i % 2 ? inner : outer;
      const angle = -Math.PI / 2 + i * Math.PI / 5;
      points.push(`${(cx + radius * Math.cos(angle)).toFixed(1)},${(cy + radius * Math.sin(angle)).toFixed(1)}`);
    }
    return points.join(" ");
  }

  const TREE_ORNAMENTS = [
    [58, 50, "#e74c3c"], [82, 48, "#f1c40f"], [70, 36, "#3498db"],
    [52, 86, "#3498db"], [90, 84, "#e74c3c"], [70, 78, "#f1c40f"],
    [36, 122, "#f1c40f"], [104, 120, "#e74c3c"], [70, 112, "#3498db"]
  ];
  const TREE_SVG = `
    <svg class="xmas-svg" viewBox="0 0 140 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="62" y="128" width="16" height="20" rx="3" fill="#8b5a2b"/>
      <g stroke-linejoin="round" stroke-width="8">
        <polygon points="70,72 126,136 14,136" fill="#1f7a47" stroke="#1f7a47"/>
        <polygon points="70,44 112,98 28,98" fill="#27894d" stroke="#27894d"/>
        <polygon points="70,22 100,62 40,62" fill="#2f9e5b" stroke="#2f9e5b"/>
      </g>
      <g class="xmas-lights" fill="none" stroke="#fff3b0" stroke-width="3.4" stroke-linecap="round" stroke-dasharray="0.1 8">
        <path d="M52 54 Q70 66 88 54"/><path d="M40 90 Q70 104 100 90"/><path d="M26 126 Q70 144 114 126"/>
      </g>
      ${TREE_ORNAMENTS.map(([x, y, color], i) => `<circle class="xmas-orn" style="--d:${(i * -.23).toFixed(2)}s" cx="${x}" cy="${y}" r="3.8" fill="${color}"/><circle cx="${x - 1.2}" cy="${y - 1.3}" r="1" fill="#fff" opacity=".85"/>`).join("")}
      <polygon class="xmas-star" points="${starPoints(70, 14, 12, 5.2)}" fill="#ffd23f" stroke="#f5a623" stroke-width="1.5" stroke-linejoin="round"/>
      <g>
        <rect x="14" y="134" width="26" height="22" rx="2" fill="#e74c3c"/><rect x="24" y="134" width="6" height="22" fill="#ffd54a"/><rect x="14" y="143" width="26" height="5" fill="#ffd54a"/><circle cx="27" cy="132" r="3.6" fill="#ffd54a"/>
        <rect x="98" y="138" width="26" height="18" rx="2" fill="#3498db"/><rect x="108" y="138" width="6" height="18" fill="#fff"/><rect x="98" y="145" width="26" height="4" fill="#fff"/><circle cx="111" cy="136" r="3.2" fill="#fff"/>
        <rect x="82" y="146" width="14" height="10" rx="1.5" fill="#9b59b6"/><rect x="87" y="146" width="4" height="10" fill="#ffd54a"/>
        <rect x="44" y="148" width="14" height="8" rx="1.5" fill="#f39c12"/><rect x="49" y="148" width="4" height="8" fill="#fff"/>
      </g>
    </svg>`;

  const SNOWMAN_SVG = `
    <svg class="xmas-svg" viewBox="0 0 100 130" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="50" cy="126" rx="31" ry="4" fill="#bcd2e6" opacity=".7"/>
      <g stroke="#7a4a22" stroke-width="3" stroke-linecap="round" fill="none">
        <path d="M68 62 L90 50 M84 53 L89 43 M84 53 L95 54"/>
        <g class="xmas-arm"><path d="M32 62 L10 46 M16 50 L9 39 M16 50 L5 50"/></g>
      </g>
      <g fill="#fff" stroke="#cddff0" stroke-width="2">
        <circle cx="50" cy="98" r="28"/><circle cx="50" cy="62" r="21"/><circle cx="50" cy="31" r="17"/>
      </g>
      <g fill="#35424a"><circle cx="50" cy="58" r="2.4"/><circle cx="50" cy="67" r="2.4"/><circle cx="50" cy="90" r="2.6"/><circle cx="50" cy="101" r="2.6"/><circle cx="50" cy="112" r="2.6"/></g>
      <rect x="56" y="48" width="9" height="24" rx="3" fill="#2ecc71"/><rect x="56" y="58" width="9" height="3" fill="#fff"/>
      <rect x="33" y="44" width="34" height="9" rx="4.5" fill="#2ecc71"/>
      <path d="M34 24 Q50 0 66 24 Z" fill="#d63031"/>
      <rect x="32" y="22" width="36" height="7" rx="3.5" fill="#fff" stroke="#cddff0" stroke-width="1.5"/>
      <circle cx="50" cy="4" r="5" fill="#fff" stroke="#cddff0" stroke-width="1.5"/>
      <ellipse cx="38" cy="35" rx="4" ry="2.6" fill="#ff9aa8" opacity=".7"/><ellipse cx="62" cy="33" rx="4" ry="2.6" fill="#ff9aa8" opacity=".7"/>
      <circle cx="43" cy="30" r="2.6" fill="#2b1a10"/><circle cx="57" cy="30" r="2.6" fill="#2b1a10"/>
      <circle cx="43.8" cy="29.1" r=".9" fill="#fff"/><circle cx="57.8" cy="29.1" r=".9" fill="#fff"/>
      <polygon points="50,33 67,36 50,39" fill="#ff8c1a"/>
      <path d="M44 41 Q50 45 56 41" fill="none" stroke="#35424a" stroke-width="1.6" stroke-linecap="round"/>
    </svg>`;

  function slideInOut(element, delay, total, hidden, bounce) {
    const enter = bounce ? [
      { transform: `translateY(${hidden})`, offset: 0 },
      { transform: "translateY(-14px)", offset: .1 },
      { transform: "translateY(0)", offset: .135 }
    ] : [
      { transform: `translateY(${hidden})`, offset: 0 },
      { transform: "translateY(0)", offset: .1 }
    ];
    return element.animate([
      ...enter,
      { transform: "translateY(0)", offset: .9 },
      { transform: `translateY(${hidden})`, offset: 1 }
    ], { duration: total, delay, easing: "ease-out", fill: "both" });
  }

  function addChristmasSnow(layer) {
    const compact = window.innerWidth <= 600;
    const width = window.innerWidth;
    const height = window.innerHeight;
    const flakes = compact ? 16 : 28;
    const dots = compact ? 14 : 26;
    const make = (flake) => {
      const size = flake ? (compact ? 15 : 18) + Math.random() * (compact ? 12 : 18) : 5 + Math.random() * 6;
      const item = document.createElement("span");
      item.className = `xmas-snow ${flake ? "xmas-flake" : "xmas-dot"}`;
      if (flake) item.textContent = "❄️";
      item.style.setProperty("--s", `${size}px`);
      item.style.opacity = "0";
      layer.append(item);
      const x = Math.random() * Math.max(1, width - size);
      const sway = (18 + Math.random() * 40) * (Math.random() < .5 ? -1 : 1);
      const spin = flake ? (Math.random() < .5 ? -1 : 1) * (60 + Math.random() * 120) : 0;
      item.animate([
        { transform: `translate3d(${x}px, ${-size * 1.5}px, 0) rotate(0deg)`, opacity: 0, offset: 0 },
        { transform: `translate3d(${x + sway}px, ${height * .2}px, 0) rotate(${spin * .25}deg)`, opacity: 1, offset: .08 },
        { transform: `translate3d(${x - sway * .7}px, ${height * .5}px, 0) rotate(${spin * .55}deg)`, opacity: 1, offset: .45 },
        { transform: `translate3d(${x + sway * .8}px, ${height * .8}px, 0) rotate(${spin * .85}deg)`, opacity: 1, offset: .8 },
        { transform: `translate3d(${x}px, ${height + size}px, 0) rotate(${spin}deg)`, opacity: 0, offset: 1 }
      ], { duration: 4300 + Math.random() * 1700, delay: Math.random() * 2300, easing: "linear", fill: "both" });
    };
    for (let i = 0; i < flakes; i++) make(true);
    for (let i = 0; i < dots; i++) make(false);
  }

  function addLightString(layer, total) {
    const width = window.innerWidth;
    const segment = window.innerWidth <= 600 ? 90 : 130;
    const sag = 20;
    const colors = ["#e74c3c", "#f1c40f", "#2ecc71", "#3498db"];
    const count = Math.ceil(width / segment);
    let path = "M0 6";
    let bulbs = "";
    for (let i = 0; i < count; i++) {
      const x0 = i * segment;
      path += ` q${segment / 2} ${sag * 2} ${segment} 0`;
      [.25, .5, .75].forEach((t, j) => {
        const x = x0 + segment * t;
        const y = 6 + 2 * (1 - t) * t * sag * 2;
        const k = i * 3 + j;
        bulbs += `<circle class="xmas-bulb" style="--d:${(k * -.31).toFixed(2)}s" cx="${x.toFixed(1)}" cy="${(y + 5).toFixed(1)}" r="5" fill="${colors[k % colors.length]}"/>`;
      });
    }
    const string = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    string.setAttribute("class", "xmas-string");
    string.setAttribute("width", width);
    string.setAttribute("height", 44);
    string.innerHTML = `<path d="${path}" fill="none" stroke="#3a5a40" stroke-width="2"/>${bulbs}`;
    layer.append(string);
    slideInOut(string, 200, total, "-120%", false);
  }

  function playChristmas() {
    const total = 8400;
    const layer = makeLayer(total + 300);
    const compact = window.innerWidth <= 600;
    const height = window.innerHeight;
    const width = window.innerWidth;
    const ground = compact ? 8 : 12;

    addChristmasSnow(layer);

    const mound = document.createElement("div");
    mound.className = "xmas-ground";
    layer.append(mound);
    slideInOut(mound, 0, total, "110%", false);

    const treeHeight = compact ? 150 : Math.min(300, height * .42);
    const tree = document.createElement("div");
    tree.className = "xmas-figure";
    tree.style.cssText = `height:${treeHeight}px;width:${treeHeight * 140 / 160}px;right:${compact ? width * .03 : width * .07}px;--ground:${ground}px`;
    tree.innerHTML = TREE_SVG;
    layer.append(tree);
    slideInOut(tree, 450, total - 450, "140%", true);

    const manHeight = compact ? 118 : Math.min(230, height * .34);
    const snowman = document.createElement("div");
    snowman.className = "xmas-figure";
    snowman.style.cssText = `height:${manHeight}px;width:${manHeight * 100 / 130}px;left:${compact ? width * .04 : width * .07}px;--ground:${ground}px`;
    snowman.innerHTML = SNOWMAN_SVG;
    const bubble = document.createElement("div");
    bubble.className = "xmas-bubble";
    bubble.style.setProperty("--bubble-size", `${compact ? 13 : Math.max(16, manHeight * .1)}px`);
    bubble.textContent = "Merry Christmas!";
    snowman.append(bubble);
    layer.append(snowman);
    slideInOut(snowman, 150, total - 150, "140%", true);
    bubble.style.opacity = "0";
    bubble.animate([
      { opacity: 0, transform: "scale(.5)", offset: 0 },
      { opacity: 1, transform: "scale(1.08)", offset: .12 },
      { opacity: 1, transform: "scale(1)", offset: .2 },
      { opacity: 1, transform: "scale(1)", offset: .85 },
      { opacity: 0, transform: "scale(.9)", offset: 1 }
    ], { duration: 5600, delay: 1600, easing: "ease-out", fill: "both" });

    addLightString(layer, total - 200);
    return true;
  }

  // ===== 元旦：3、2、1 倒數 + 煙火（無聲、不做全畫面閃白） =====
  function addFireworks(layer, total) {
    const width = window.innerWidth;
    const height = window.innerHeight;
    const compact = width <= 600;
    const scale = Math.min(window.devicePixelRatio || 1, 2);
    const canvas = document.createElement("canvas");
    canvas.className = "ny-canvas";
    canvas.width = width * scale;
    canvas.height = height * scale;
    layer.append(canvas);
    const context = canvas.getContext("2d");
    if (!context) return;
    context.scale(scale, scale);

    const colors = ["#ffd23f", "#ff6b6b", "#4dd7fa", "#7cf29a", "#d79bff", "#ff9f43"];
    const radius = Math.min(width, height) * (compact ? .3 : .24);
    // [爆開時間, 橫向位置, 縱向位置, 形狀, 大小倍率]
    const shows = [
      [3500, .5, .32, "circle", 1.35],
      [4300, .22, .24, "heart", .95], [4750, .78, .28, "star", .95],
      [5350, .3, .7, "circle", .85], [5700, .72, .72, "heart", .85],
      [6200, .5, .17, "star", 1], [6600, .16, .45, "circle", .8], [6800, .84, .5, "circle", .8]
    ].map(([at, x, y, shape, size], index) => ({
      at, x: width * x, y: height * y, color: colors[index % colors.length],
      points: fireworkPoints(shape, compact ? 40 : 64).map(([px, py]) => [px * radius * size, py * radius * size])
    }));
    const rise = 600;
    const life = 1500;
    let startTime = 0;

    function dot(x, y, size, color, alpha) {
      context.globalAlpha = alpha;
      context.fillStyle = color;
      context.beginPath();
      context.arc(x, y, size, 0, Math.PI * 2);
      context.fill();
    }

    function frame(now) {
      if (!startTime) startTime = now;
      const elapsed = now - startTime;
      context.clearRect(0, 0, width, height);
      shows.forEach(show => {
        const age = elapsed - show.at;
        if (age < -rise || age > life) return;
        if (age < 0) {   // 升空
          const t = 1 + age / rise;
          const y = height - (height - show.y) * (1 - (1 - t) * (1 - t));
          for (let i = 0; i < 6; i++) dot(show.x, y + i * 9, 3.5 - i * .45, "#fff3b0", 1 - i * .16);
          return;
        }
        const t = age / life;
        const spread = 1 - Math.pow(1 - t, 3);
        const fade = Math.max(0, 1 - Math.pow(t, 2.2));
        show.points.forEach(([px, py]) => {
          [1, .78, .56].forEach((tail, i) => {
            dot(show.x + px * spread * tail, show.y + py * spread * tail + 55 * t * t,
              (compact ? 2.6 : 3.6) * (1 - i * .25), show.color, fade * (1 - i * .35));
          });
        });
      });
      if (elapsed < total) animationFrames.push(window.requestAnimationFrame(frame));
    }
    animationFrames.push(window.requestAnimationFrame(frame));
  }

  // 回傳單位大小（半徑約 1）的煙火形狀座標
  function fireworkPoints(shape, count) {
    return Array.from({ length: count }, (_, i) => {
      const angle = i / count * Math.PI * 2;
      if (shape === "heart") {
        return [Math.pow(Math.sin(angle), 3),
          -(13 * Math.cos(angle) - 5 * Math.cos(2 * angle) - 2 * Math.cos(3 * angle) - Math.cos(4 * angle)) / 16];
      }
      if (shape === "star") {
        const position = i / count * 10;
        const from = Math.floor(position);
        const corner = k => {
          const r = k % 2 ? .45 : 1.1;
          const a = -Math.PI / 2 + k * Math.PI / 5;
          return [r * Math.cos(a), r * Math.sin(a)];
        };
        const [x0, y0] = corner(from), [x1, y1] = corner(from + 1), part = position - from;
        return [x0 + (x1 - x0) * part, y0 + (y1 - y0) * part];
      }
      const r = i % 2 ? .62 : 1;
      return [r * Math.cos(angle), r * Math.sin(angle)];
    });
  }

  function playNewYear() {
    const total = 8400;
    const layer = makeLayer(total + 300);
    const sky = document.createElement("div");
    sky.className = "ny-sky";
    layer.append(sky);
    sky.animate([
      { opacity: 0 }, { opacity: 1, offset: .05 }, { opacity: 1, offset: .9 }, { opacity: 0 }
    ], { duration: total, fill: "both" });
    addFireworks(layer, total);

    [["3", "Three"], ["2", "Two"], ["1", "One"]].forEach(([number, word], index) => {
      const count = document.createElement("div");
      count.className = "ny-count";
      count.innerHTML = `<b>${number}</b><span>${word}</span>`;
      layer.append(count);
      count.animate([
        { opacity: 0, transform: "translateY(-50%) scale(.4)" },
        { opacity: 1, transform: "translateY(-50%) scale(1.08)", offset: .25 },
        { opacity: 1, transform: "translateY(-50%) scale(1)", offset: .75 },
        { opacity: 0, transform: "translateY(-50%) scale(.8)" }
      ], { duration: 900, delay: 200 + index * 900, easing: "ease-out", fill: "both" });
    });

    const now = new Date();
    const year = now.getFullYear() + (now.getMonth() >= 6 ? 1 : 0);   // 下半年顯示即將到來的年份
    const greeting = document.createElement("div");
    greeting.className = "ny-greeting";
    greeting.innerHTML = `<span>Happy</span><span>New Year!</span><span>${year}</span>`;
    layer.append(greeting);
    greeting.animate([
      { opacity: 0, transform: "translateY(-50%) scale(.3)", offset: 0 },
      { opacity: 1, transform: "translateY(-50%) scale(1.07)", offset: .1 },
      { opacity: 1, transform: "translateY(-50%) scale(1)", offset: .16 },
      { opacity: 1, transform: "translateY(-50%) scale(1)", offset: .86 },
      { opacity: 0, transform: "translateY(-50%) scale(.95)", offset: 1 }
    ], { duration: total - 3600, delay: 3600, easing: "ease-out", fill: "both" });
    return true;
  }

  // ===== 農曆新年：春聯展開 + 鞭炮 + 春字拜年（無聲） =====
  const COUPLET = Object.freeze({ top: "吉祥如意", first: "三羊開泰迎新歲", second: "五福臨門賀豐年" });

  // 紙屑與火光：從 (x, y) 往外散開後落下
  function burstCracker(layer, x, y, delay) {
    const colors = ["#d7191f", "#ef3b32", "#d7191f", "#f4b62c"];
    const glow = document.createElement("span");
    glow.className = "lny-bit";
    glow.style.cssText = "width:56px;height:56px;border-radius:50%;opacity:0;background:radial-gradient(rgba(255,214,90,.9),rgba(255,140,30,0) 70%)";
    layer.append(glow);
    glow.animate([
      { transform: `translate(${x - 28}px, ${y - 28}px) scale(.3)`, opacity: 0 },
      { transform: `translate(${x - 28}px, ${y - 28}px) scale(1)`, opacity: .85, offset: .3 },
      { transform: `translate(${x - 28}px, ${y - 28}px) scale(1.3)`, opacity: 0 }
    ], { duration: 420, delay, fill: "both" });
    for (let i = 0; i < 7; i++) {
      const bit = document.createElement("span");
      bit.className = "lny-bit";
      bit.style.cssText = `width:${6 + Math.random() * 5}px;height:${4 + Math.random() * 4}px;opacity:0;background:${colors[i % colors.length]}`;
      layer.append(bit);
      const dx = (Math.random() - .5) * 130;
      const dy = -20 - Math.random() * 50;
      bit.animate([
        { transform: `translate(${x}px, ${y}px) rotate(0deg)`, opacity: 1 },
        { transform: `translate(${x + dx * .7}px, ${y + dy}px) rotate(200deg)`, opacity: 1, offset: .35 },
        { transform: `translate(${x + dx}px, ${y + 110}px) rotate(480deg)`, opacity: 0 }
      ], { duration: 1100 + Math.random() * 500, delay, easing: "ease-out", fill: "forwards" });
    }
  }

  function addFirecrackers(layer, x, top, char, offset) {
    const count = 10;
    const step = char * .5;
    const cord = document.createElement("span");
    cord.className = "lny-cord";
    cord.style.cssText = `left:${x}px;top:0;height:${top + step * count}px`;
    layer.append(cord);
    cord.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 400, delay: 5000, fill: "both" });
    for (let i = 0; i < count; i++) {
      const side = i % 2 ? 1 : -1;
      const y = top + i * step;
      const cracker = document.createElement("span");
      cracker.className = "lny-cracker";
      cracker.style.cssText = `left:${x - char * .12 + side * char * .15}px;top:${y}px;transform:rotate(${side * -22}deg)`;
      layer.append(cracker);
      const delay = 1400 + (count - 1 - i) * 330 + offset;   // 由下往上炸
      cracker.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 80, delay, fill: "forwards" });
      burstCracker(layer, x + side * char * .15, y + char * .3, delay);
    }
  }

  function addLuckyRain(layer, delay) {
    const width = window.innerWidth;
    const height = window.innerHeight;
    const count = width <= 600 ? 14 : 24;
    for (let i = 0; i < count; i++) {
      const coin = i % 2 === 1;
      const size = coin ? 18 + Math.random() * 8 : 26 + Math.random() * 14;
      const item = document.createElement("span");
      item.className = "lny-bit";
      item.style.cssText = coin
        ? `width:${size}px;height:${size}px;border-radius:50%;background:#f7c843;border:3px solid #c98f12;box-sizing:border-box;opacity:0`
        : `font-size:${size}px;line-height:1;opacity:0`;
      if (!coin) item.textContent = "🧧";
      layer.append(item);
      const x = Math.random() * (width - size);
      const spin = (Math.random() - .5) * 360;
      item.animate([
        { transform: `translate(${x}px, ${-size * 2}px) rotate(0deg)`, opacity: 1 },
        { transform: `translate(${x}px, ${height + size}px) rotate(${spin}deg)`, opacity: 1 }
      ], { duration: 1600 + Math.random() * 900, delay: delay + Math.random() * 900, easing: "ease-in", fill: "forwards" });
    }
  }

  function playLunarNewYear() {
    const total = 8400;
    const layer = makeLayer(total + 300);
    const width = window.innerWidth;
    const height = window.innerHeight;
    const compact = width <= 600;
    const char = Math.min(width * (compact ? .105 : .055), height * .078, 68);
    const edge = compact ? 8 : width * .06;
    const sideTop = height * .02 + char * 1.9;

    const stage = document.createElement("div");
    stage.className = "lny-stage";
    stage.style.setProperty("--char", `${char}px`);
    stage.style.setProperty("--edge", `${edge}px`);
    stage.style.setProperty("--side-top", `${sideTop}px`);
    stage.style.setProperty("--spring", `${Math.min(width * .24, height * .17, 170)}px`);
    stage.style.setProperty("--center-width", `${width - 2 * (edge + char * 2.2)}px`);
    const chars = text => [...text].map(c => `<span>${c}</span>`).join("");
    // 傳統貼法：上聯在右、下聯在左、橫批由右到左
    stage.innerHTML = `<div class="lny-paper lny-top">${chars(COUPLET.top)}</div>` +
      `<div class="lny-paper lny-side first">${chars(COUPLET.first)}</div>` +
      `<div class="lny-paper lny-side second">${chars(COUPLET.second)}</div>` +
      `<div class="lny-center"><div class="lny-spring"><span>春</span></div>` +
      `<div class="lny-greeting">Happy<br>Chinese<br>New Year!</div><div class="lny-sheep">🐑</div></div>`;
    layer.append(stage);
    stage.animate([
      { opacity: 0 }, { opacity: 1, offset: .04 }, { opacity: 1, offset: .92 }, { opacity: 0 }
    ], { duration: total, fill: "both" });

    stage.querySelectorAll(".lny-paper").forEach(paper => {
      const top = paper.classList.contains("lny-top");
      paper.animate([
        { clipPath: top ? "inset(0 50% 0 50%)" : "inset(0 0 100% 0)" },
        { clipPath: "inset(-12px -12px -12px -12px)" }
      ], { duration: 900, delay: paper.classList.contains("second") ? 500 : top ? 800 : 200, easing: "ease-out", fill: "both" });
    });

    const inner = edge + char * 1.7;
    addFirecrackers(stage, width - inner, sideTop + char * .8, char, 0);
    addFirecrackers(stage, inner, sideTop + char * .8, char, 165);
    addLuckyRain(stage, 4900);

    // 疊在紙屑上方，避免被擋住
    const center = stage.querySelector(".lny-center");
    stage.append(center);
    const pop = (selector, delay, turn) => center.querySelector(selector).animate([
      { opacity: 0, transform: `${turn} scale(.3)` },
      { opacity: 1, transform: `${turn} scale(1.1)`, offset: .7 },
      { opacity: 1, transform: `${turn} scale(1)` }
    ], { duration: 600, delay, easing: "ease-out", fill: "both" });
    pop(".lny-spring", 4800, "rotate(45deg)");
    pop(".lny-greeting", 5300, "");
    pop(".lny-sheep", 5800, "");
    return true;
  }

  function playTheme(code) {
    if (reducedMotion()) return false;
    if (code === "new-year") return playNewYear();
    if (code === "lunar-new-year") return playLunarNewYear();
    if (code === "halloween") return playHalloween();
    if (code === "thanksgiving") return playThanksgiving();
    if (code === "christmas") return playChristmas();
    if (EMOJI_ONLY[code]) return playEmoji(EMOJI_ONLY[code]);
    return false;
  }

  function clearSinny() {
    window.clearTimeout(sinnyTimer);
    sinnyTimer = 0;
    document.getElementById(SINNY_LAYER_ID)?.remove();
  }

  function positionSinny(layer) {
    const panel = document.querySelector(".clock-panel");
    if (!panel) return false;
    const rect = panel.getBoundingClientRect();
    const left = Math.max(0, rect.left);
    const top = Math.max(0, rect.top);
    const right = Math.min(window.innerWidth, rect.right);
    const bottom = Math.min(window.innerHeight, rect.bottom);
    if (right <= left || bottom <= top) return false;
    Object.assign(layer.style, { left: `${left}px`, top: `${top}px`, width: `${right - left}px`, height: `${bottom - top}px` });
    return true;
  }

  async function showSinny() {
    const request = ++sinnyRequest;
    clearSinny();
    stop();
    try {
      sinnyManifest ||= fetch(new URL("manifest.json", sinnyBase)).then(response => {
        if (!response.ok) throw new Error(`Sinny manifest: ${response.status}`);
        return response.json();
      }).catch(error => { sinnyManifest = null; throw error; });
      const manifest = await sinnyManifest;
      if (request !== sinnyRequest) return;
      const files = manifest.images.map(item => item.file).filter(file => /^[a-z0-9-]+\.webp$/.test(file));
      const choices = files.filter(file => file !== previousSinny);
      if (!choices.length) return;
      const file = choices[Math.floor(Math.random() * choices.length)];
      const image = new Image();
      image.alt = "";
      image.src = new URL(file, sinnyBase).href;
      await image.decode();
      if (request !== sinnyRequest) return;
      const layer = document.createElement("div");
      layer.id = SINNY_LAYER_ID;
      layer.setAttribute("aria-hidden", "true");
      if (!positionSinny(layer)) return;
      layer.append(image);
      document.body.append(layer);
      previousSinny = file;
      sinnyTimer = window.setTimeout(clearSinny, SINNY_DURATION);
    } catch (error) {
      console.warn("Sinny 角色圖片無法載入。", error);
    }
  }

  async function onTrigger() {
    const request = ++sinnyRequest;
    clearSinny();
    stop();
    const code = await loadSelected();
    if (request !== sinnyRequest) return;
    if (code === "sinny" || !playTheme(code)) showSinny();
  }

  function bindTrigger() {
    installStyles();
    document.getElementById(TRIGGER_ID)?.addEventListener("click", onTrigger);
    loadSelected();   // 先讀一次，讓第一次按的時候比較快
  }

  window.SeasonalEffects = Object.freeze({ play: playTheme, stop, reload: loadSelected });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bindTrigger, { once: true });
  else bindTrigger();
})();
