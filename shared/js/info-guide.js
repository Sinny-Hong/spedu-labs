/* Sinny Spedu Labs｜指南型頁面共用互動腳本
   處理：手機版頂部可收合目錄切換、自動關閉，以及桌面／手機章節高亮同步。 */
(() => {
  "use strict";

  const toggleBtn = document.querySelector("[data-toc-toggle]");
  const mobileToc = document.querySelector("[data-mobile-toc]");

  function setTocOpen(open) {
    if (!toggleBtn || !mobileToc) return;
    mobileToc.hidden = !open;
    toggleBtn.setAttribute("aria-expanded", String(open));
  }

  if (toggleBtn && mobileToc) {
    toggleBtn.addEventListener("click", () => {
      const isOpen = toggleBtn.getAttribute("aria-expanded") === "true";
      setTocOpen(!isOpen);
    });

    mobileToc.addEventListener("click", (event) => {
      if (event.target.closest("a, button")) {
        setTocOpen(false);
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && toggleBtn.getAttribute("aria-expanded") === "true") {
        setTocOpen(false);
        toggleBtn.focus();
      }
    });

    document.addEventListener("click", (event) => {
      if (toggleBtn.getAttribute("aria-expanded") !== "true") return;
      if (!event.target.closest(".mobile-header")) {
        setTocOpen(false);
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth >= 901 && toggleBtn.getAttribute("aria-expanded") === "true") {
        setTocOpen(false);
      }
    });
  }

  // 章節捲動高亮（桌機側欄與手機收合目錄同步）
  const sections = [...document.querySelectorAll("[data-section]")];
  const anchorLinks = [...document.querySelectorAll('.section-nav a[href^="#"]')];

  if (sections.length && anchorLinks.length) {
    const activate = (id) => {
      anchorLinks.forEach((link) => {
        const isActive = link.getAttribute("href") === `#${id}`;
        link.classList.toggle("active", isActive);
        if (isActive) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
    };

    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) activate(visible.target.id);
    }, { rootMargin: "-14% 0px -64% 0px", threshold: [0, .15, .4] });

    sections.forEach((sec) => observer.observe(sec));

    const initialHash = location.hash ? location.hash.slice(1) : "";
    const hasHashSection = sections.some((sec) => sec.id === initialHash);
    activate(hasHashSection ? initialHash : sections[0].id);

    anchorLinks.forEach((link) => {
      link.addEventListener("click", (ev) => {
        const targetId = link.getAttribute("href").slice(1);
        const targetEl = targetId ? document.getElementById(targetId) : null;
        if (!targetEl) return;
        ev.preventDefault();
        activate(targetId);
        targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }
})();
