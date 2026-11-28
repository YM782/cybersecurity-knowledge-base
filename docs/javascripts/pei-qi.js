(function () {
  "use strict";

  const BOOKMARK_KEY = "ym782.peiqi.bookmarks.v1";
  const PROGRESS_KEY = "ym782.peiqi.progress.v1";

  function readStore(key, fallback) {
    try {
      const value = JSON.parse(localStorage.getItem(key) || "null");
      return value === null ? fallback : value;
    } catch (_) {
      return fallback;
    }
  }

  function writeStore(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (_) {
      // Private browsing or storage restrictions: the site remains usable.
    }
  }

  function getBookmarks() {
    const value = readStore(BOOKMARK_KEY, []);
    return Array.isArray(value) ? value : [];
  }

  function setBookmarks(value) {
    writeStore(BOOKMARK_KEY, value);
  }

  function setupBookmarks() {
    document.querySelectorAll("a.pq-bookmark-link, a[href^=\"https://peiqi.wgpsec.org/\"]").forEach(function (anchor) {
      const href = anchor.href;
      const title = anchor.dataset.title || anchor.textContent.trim();
      if (!href || !/^https?:$/.test(new URL(href).protocol)) return;

      const button = document.createElement("button");
      button.type = "button";
      button.className = "pq-bookmark-toggle";
      button.setAttribute("aria-label", "收藏或取消收藏 " + title);

      function refresh() {
        const saved = getBookmarks().some(function (item) {
          return item.href === href;
        });
        button.textContent = saved ? "★ 已收藏" : "☆ 收藏";
        button.classList.toggle("is-saved", saved);
      }

      button.addEventListener("click", function () {
        const list = getBookmarks();
        const index = list.findIndex(function (item) {
          return item.href === href;
        });
        if (index >= 0) {
          list.splice(index, 1);
        } else {
          list.push({ title: title, href: href, savedAt: new Date().toISOString() });
        }
        setBookmarks(list);
        refresh();
        renderBookmarks();
      });

      anchor.insertAdjacentElement("afterend", button);
      refresh();
    });
    renderBookmarks();
  }

  function renderBookmarks() {
    const target = document.getElementById("pq-bookmarks-list");
    if (!target) return;
    const list = getBookmarks();
    target.replaceChildren();

    if (!list.length) {
      const empty = document.createElement("p");
      empty.textContent = "还没有收藏。请先到漏洞、红蓝对抗或 CTF 分类页添加收藏。";
      target.appendChild(empty);
      return;
    }

    list.forEach(function (item) {
      const row = document.createElement("div");
      row.className = "pq-bookmark-row";
      const link = document.createElement("a");
      link.href = item.href;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = item.title || item.href;
      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "pq-bookmark-remove";
      remove.textContent = "移除";
      remove.addEventListener("click", function () {
        setBookmarks(getBookmarks().filter(function (saved) {
          return saved.href !== item.href;
        }));
        renderBookmarks();
        document.querySelectorAll("a.pq-bookmark-link").forEach(function (anchor) {
          if (anchor.href === item.href) {
            const button = anchor.nextElementSibling;
            if (button && button.classList.contains("pq-bookmark-toggle")) {
              button.textContent = "☆ 收藏";
              button.classList.remove("is-saved");
            }
          }
        });
      });
      row.append(link, remove);
      target.appendChild(row);
    });
  }

  function setupProgress() {
    document.querySelectorAll(".task-list-item input[type='checkbox']").forEach(function (checkbox, index) {
      const item = checkbox.closest(".task-list-item");
      const label = item ? item.textContent.trim() : "item-" + index;
      const key = location.pathname + "::" + label;
      const progress = readStore(PROGRESS_KEY, {});
      if (Object.prototype.hasOwnProperty.call(progress, key)) {
        checkbox.checked = Boolean(progress[key]);
      }
      checkbox.addEventListener("change", function () {
        const current = readStore(PROGRESS_KEY, {});
        current[key] = checkbox.checked;
        writeStore(PROGRESS_KEY, current);
      });
    });
  }

  function setupFilter() {
    const input = document.getElementById("pq-filter");
    if (!input) return;
    input.addEventListener("input", function () {
      const query = input.value.trim().toLocaleLowerCase();
      document.querySelectorAll(".pq-card").forEach(function (card) {
        const text = (card.textContent + " " + (card.dataset.keywords || "")).toLocaleLowerCase();
        card.hidden = query.length > 0 && !text.includes(query);
      });
    });
  }

  function init() {
    setupBookmarks();
    setupProgress();
    setupFilter();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();