// 心評工具共用：年級／個案同步、下拉分數選單、複製表格
(() => {
  "use strict";
  const GRADE_KEY = "spedu-assess-grade"; // "7" | "8" | "9"
  const NAME_KEY = "spedu-assess-name";
  const read = key => { try { return localStorage.getItem(key); } catch { return null; } };
  const write = (key, val) => { try { localStorage.setItem(key, val); } catch {} };

  const style = document.createElement("style");
  style.textContent = `
    select.num-sel { width: 100%; padding: 6px 4px; border: 1px solid #94a3b8; border-radius: 7px; background: #fffbeb; font-size: 0.95rem; font-weight: 800; text-align: center; text-align-last: center; color: #0f172a; }
    td select.num-sel { width: 48px; padding: 4px 2px; font-size: 0.9rem; }
    .btn-copy-table { background: #0f766e !important; color: #fff !important; border: none !important; }
    .kit-toast { position: fixed; left: 50%; bottom: 18px; transform: translateX(-50%); background: #0f172a; color: #fff; padding: 8px 14px; border-radius: 999px; font-size: 0.85rem; font-weight: 700; z-index: 9999; box-shadow: 0 6px 18px #0004; }
  `;
  document.head.appendChild(style);

  function toast(msg) {
    const el = document.createElement("div");
    el.className = "kit-toast";
    el.textContent = msg;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1600);
  }

  // 0～max 的下拉選項（手機會顯示滾輪／清單）
  function opts(max, value) {
    let html = "";
    for (let i = 0; i <= max; i++) html += `<option value="${i}"${i === Number(value) ? " selected" : ""}>${i}</option>`;
    return html;
  }

  // 年級同步：map 例如 { "7": "國一", "8": "國二", "9": "國三" }
  function bindGrade(select, map, onChange) {
    const toCode = Object.fromEntries(Object.entries(map).map(([k, v]) => [v, k]));
    const apply = code => {
      if (!map[code] || select.value === map[code]) return;
      select.value = map[code];
      onChange();
    };
    apply(read(GRADE_KEY));
    select.addEventListener("change", () => { if (toCode[select.value]) write(GRADE_KEY, toCode[select.value]); });
    window.addEventListener("storage", e => { if (e.key === GRADE_KEY) apply(e.newValue); });
  }

  // 個案代號同步（僅供辨識，不帶入摘要）
  function bindName(input) {
    const saved = read(NAME_KEY);
    if (saved && !input.value) input.value = saved;
    input.placeholder = "僅供自己辨識，不會寫入摘要";
    input.addEventListener("input", () => write(NAME_KEY, input.value));
    window.addEventListener("storage", e => { if (e.key === NAME_KEY) input.value = e.newValue || ""; });
  }

  const cellText = cell => {
    if (cell.classList.contains("diag-cell")) return "";
    const clone = cell.cloneNode(true);
    // 複製出的欄位不保留目前選值，改讀原本欄位
    const live = [...cell.querySelectorAll("select, input")];
    clone.querySelectorAll("select, input").forEach((el, i) => {
      const src = live[i];
      el.replaceWith(src.tagName === "SELECT" ? (src.options[src.selectedIndex]?.text ?? "") : src.value);
    });
    clone.querySelectorAll("br").forEach(b => b.replaceWith(" "));
    return clone.textContent.replace(/\s+/g, " ").trim();
  };

  // tables：<table> 元素，或二維陣列（第一列為標題）
  function copyTables(tables) {
    const css = "border:1px solid #000;padding:4px 6px;text-align:center;font-size:11pt;";
    const htmlParts = [];
    const textParts = [];
    tables.forEach(t => {
      const rows = Array.isArray(t)
        ? t.map((r, i) => r.map(v => ({ text: String(v), th: i === 0, colspan: 1, rowspan: 1 })))
        : [...t.rows].map(tr => [...tr.cells].map(c => ({
            text: cellText(c), th: c.tagName === "TH", colspan: c.colSpan, rowspan: c.rowSpan
          })));
      htmlParts.push(`<table style="border-collapse:collapse;">${rows.map(r => `<tr>${r.map(c => {
        const tag = c.th ? "th" : "td";
        const span = (c.colspan > 1 ? ` colspan="${c.colspan}"` : "") + (c.rowspan > 1 ? ` rowspan="${c.rowspan}"` : "");
        const safe = c.text.replace(/&/g, "&amp;").replace(/</g, "&lt;");
        return `<${tag}${span} style="${css}${c.th ? "font-weight:bold;background:#eee;" : ""}">${safe}</${tag}>`;
      }).join("")}</tr>`).join("")}</table>`);
      textParts.push(rows.map(r => r.map(c => c.text + "\t".repeat(c.colspan - 1)).join("\t")).join("\n"));
    });
    const html = htmlParts.join("<br>");
    const text = textParts.join("\n\n");
    const done = () => toast("已複製表格，可直接貼到摘要表");
    const fallback = () => {
      const box = document.createElement("div");
      box.contentEditable = "true";
      box.style.cssText = "position:fixed;left:-9999px;top:0;";
      box.innerHTML = html;
      document.body.appendChild(box);
      const range = document.createRange();
      range.selectNodeContents(box);
      const sel = getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      let ok = false;
      try { ok = document.execCommand("copy"); } catch {}
      sel.removeAllRanges();
      box.remove();
      ok ? done() : alert("此瀏覽器無法自動複製，請改用電腦版瀏覽器。");
    };
    if (navigator.clipboard && window.ClipboardItem) {
      navigator.clipboard.write([new ClipboardItem({
        "text/html": new Blob([html], { type: "text/html" }),
        "text/plain": new Blob([text], { type: "text/plain" })
      })]).then(done, fallback);
    } else fallback();
  }

  window.AssessKit = { opts, bindGrade, bindName, copyTables, toast };
})();
