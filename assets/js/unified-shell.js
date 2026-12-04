/* Scratch AI Classroom — 統一 EP00 風格小單元分頁控制器 */
(function () {
  "use strict";

  window.initUnifiedTabs = function initUnifiedTabs(opts) {
    const options = opts || {};
    const slides = Array.from(document.querySelectorAll("main > section.u-slide"));
    const nav = document.getElementById("uNav");
    const prevBtn = document.getElementById("uPrev");
    const nextBtn = document.getElementById("uNext");
    const pageOut = document.getElementById("uPage");
    const fullBtn = document.getElementById("uFull");
    if (!slides.length || !nav) return null;

    let current = 0;

    function show(index, scrollTop = true) {
      current = Math.max(0, Math.min(index, slides.length - 1));
      slides.forEach((s, i) => s.classList.toggle("active", i === current));
      Array.from(nav.children).forEach((b, i) => {
        const active = i === current;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      if (pageOut) pageOut.textContent = `${current + 1} / ${slides.length}`;
      if (prevBtn) prevBtn.disabled = current === 0;
      if (nextBtn) nextBtn.disabled = current === slides.length - 1;
      if (scrollTop) window.scrollTo(0, 0);
      if (typeof options.onShow === "function") options.onShow(current, slides[current]);
    }

    nav.replaceChildren();
    slides.forEach((s, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = s.dataset.tab || `步驟 ${i + 1}`;
      btn.setAttribute("role", "tab");
      btn.onclick = () => show(i);
      nav.append(btn);
    });

    if (prevBtn) prevBtn.onclick = () => show(current - 1);
    if (nextBtn) nextBtn.onclick = () => show(current + 1);

    if (fullBtn) {
      fullBtn.onclick = async () => {
        try {
          if (document.fullscreenElement) await document.exitFullscreen();
          else await document.documentElement.requestFullscreen();
        } catch {
          fullBtn.textContent = "瀏覽器不支援全螢幕";
        }
      };
    }

    function openByHash(hash) {
      if (!hash || hash === "#") return false;
      const target = document.querySelector(hash);
      if (!target) return false;
      const slideIndex = slides.findIndex(s => s === target || s.contains(target));
      if (slideIndex < 0) return false;
      show(slideIndex, false);
      target.scrollIntoView({ block: "start" });
      return true;
    }

    document.addEventListener("click", e => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const hash = link.getAttribute("href");
      if (openByHash(hash)) e.preventDefault();
    });

    window.addEventListener("hashchange", () => openByHash(location.hash));

    document.addEventListener("keydown", e => {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      const tag = e.target && e.target.tagName;
      if (/INPUT|SELECT|TEXTAREA|CANVAS/.test(tag) || e.target?.classList?.contains("arena")) return;
      if (e.key === "ArrowLeft") show(current - 1);
      else if (e.key === "ArrowRight") show(current + 1);
    });

    if (!openByHash(location.hash)) show(0, false);

    return {
      show,
      current: () => current,
      count: slides.length,
    };
  };
})();
