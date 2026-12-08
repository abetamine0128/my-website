// ディズニーパークガイド アプリ本体
(function () {
  "use strict";

  const CAT_LABEL = { sweet: "スウィーツ", snack: "スナック", drink: "ドリンク", set: "セット・食事" };
  const LS_KEY = "disney-guide-bookmarks";

  let currentPark = "tdl";
  let currentFilter = "all";
  let bookmarks = loadBookmarks();

  function loadBookmarks() {
    try {
      const raw = localStorage.getItem(LS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function saveBookmarks() {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(bookmarks));
    } catch (e) { /* 保存できない環境では無視 */ }
  }

  function yen(n) {
    return "¥" + n.toLocaleString("ja-JP");
  }

  function esc(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // 画像がないメニュー用のカテゴリ別イラスト（SVG）
  function foodArt(cat) {
    const common = 'width="100%" height="100%" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"';
    const shapes = {
      sweet: '<circle cx="200" cy="150" r="62" fill="#f6c453"/><rect x="192" y="52" width="16" height="44" rx="8" fill="#b45309"/><circle cx="176" cy="128" r="14" fill="#fff7e0"/><circle cx="222" cy="166" r="12" fill="#fff7e0"/>',
      snack: '<rect x="120" y="96" width="160" height="110" rx="26" fill="#f59e0b"/><rect x="120" y="96" width="160" height="34" rx="17" fill="#d97706"/><circle cx="168" cy="168" r="9" fill="#92400e"/><circle cx="212" cy="182" r="9" fill="#92400e"/><circle cx="238" cy="160" r="9" fill="#92400e"/>',
      drink: '<path d="M168 84 h64 l-8 132 a12 12 0 0 1 -12 12 h-24 a12 12 0 0 1 -12 -12 z" fill="#60a5fa"/><rect x="196" y="40" width="10" height="58" rx="5" transform="rotate(14 200 70)" fill="#2563eb"/><path d="M172 128 h56 l-3 44 h-50 z" fill="#dbeafe"/>',
      set: '<circle cx="200" cy="158" r="76" fill="#e5e7eb"/><circle cx="200" cy="158" r="56" fill="#ffffff"/><path d="M158 158 a42 42 0 0 1 84 0 z" fill="#f97316"/><rect x="150" y="196" width="100" height="8" rx="4" fill="#9ca3af"/>'
    };
    const bg = { sweet: "#fdf6e9", snack: "#fef3e2", drink: "#eef4ff", set: "#f2f7ee" };
    return '<svg ' + common + '><rect width="400" height="300" fill="' + (bg[cat] || "#f7f8fa") + '"/>' + (shapes[cat] || shapes.snack) + "</svg>";
  }

  function allFoods() {
    const out = [];
    Object.keys(PARK_DATA).forEach(function (park) {
      PARK_DATA[park].foods.forEach(function (f) {
        out.push({ park: park, food: f });
      });
    });
    return out;
  }

  function renderFoods() {
    const q = document.getElementById("foodSearch").value.trim().toLowerCase();
    const foods = PARK_DATA[currentPark].foods.filter(function (f) {
      const matchCat = currentFilter === "all" || f.cat === currentFilter;
      const matchQ = !q || (f.name + f.shop + f.area).toLowerCase().indexOf(q) !== -1;
      return matchCat && matchQ;
    });

    const grid = document.getElementById("foodGrid");
    grid.innerHTML = foods.map(function (f) {
      const on = bookmarks.indexOf(f.id) !== -1;
      const visual = f.img
        ? '<img src="' + esc(f.img) + '" alt="' + esc(f.name) + '" loading="lazy">'
        : foodArt(f.cat);
      return (
        '<article class="food-card">' +
          visual +
          '<div class="food-body">' +
            '<span class="tag">' + CAT_LABEL[f.cat] + "</span>" +
            '<div class="food-name">' + esc(f.name) + "</div>" +
            '<div class="food-meta">' + esc(f.shop) + (f.area ? "｜" + esc(f.area) : "") + "</div>" +
            '<div class="food-meta">' + esc(f.note) + "</div>" +
            '<div class="food-foot">' +
              '<span class="food-price">' + yen(f.price) + "</span>" +
              '<button class="star-btn' + (on ? " is-on" : "") + '" data-bookmark="' + f.id + '" aria-label="マイメニューに保存">★</button>' +
            "</div>" +
          "</div>" +
        "</article>"
      );
    }).join("");

    document.getElementById("foodEmpty").hidden = foods.length > 0;
    bindStars(grid);
  }

  function renderBookmarks() {
    const list = document.getElementById("bookmarkList");
    const items = allFoods().filter(function (x) {
      return bookmarks.indexOf(x.food.id) !== -1;
    });
    document.getElementById("bookmarkCount").textContent = items.length;
    document.getElementById("bookmarkEmpty").style.display = items.length ? "none" : "";
    list.innerHTML = items.map(function (x) {
      const parkName = x.park === "tdl" ? "ランド" : "シー";
      return (
        '<div class="bookmark-item">' +
          '<span class="b-name">' + esc(x.food.name) + "</span>" +
          '<span class="b-meta">' + parkName + "｜" + esc(x.food.shop) + "<br>" + yen(x.food.price) + "</span>" +
          '<button class="star-btn is-on" data-bookmark="' + x.food.id + '" aria-label="マイメニューから外す">★</button>' +
        "</div>"
      );
    }).join("");
    bindStars(list);
  }

  function bindStars(root) {
    root.querySelectorAll("[data-bookmark]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const id = btn.getAttribute("data-bookmark");
        const i = bookmarks.indexOf(id);
        if (i === -1) bookmarks.push(id);
        else bookmarks.splice(i, 1);
        saveBookmarks();
        renderFoods();
        renderBookmarks();
      });
    });
  }

  function renderRestaurants() {
    document.getElementById("restaurantList").innerHTML =
      PARK_DATA[currentPark].restaurants.map(function (r) {
        const pills =
          '<span class="pill strong">' + esc(r.area) + "</span>" +
          '<span class="pill">' + esc(r.genre) + "</span>" +
          '<span class="pill">' + esc(r.budget) + "</span>" +
          (r.ps ? '<span class="pill">プライオリティ・シーティング対象</span>' : "") +
          (r.mo ? '<span class="pill">モバイルオーダー対応</span>' : "");
        return (
          '<article class="info-card"><h4>' + esc(r.name) + "</h4>" +
          "<p>" + esc(r.note) + "</p>" +
          '<div class="meta-row">' + pills + "</div></article>"
        );
      }).join("");
  }

  function renderAttractions() {
    const data = PARK_DATA[currentPark];
    const card = function (a) {
      return (
        '<article class="info-card"><h4>' + esc(a.name) + "</h4>" +
        "<p>" + esc(a.note) + "</p>" +
        '<div class="meta-row"><span class="pill strong">' + esc(a.area) + "</span></div></article>"
      );
    };
    document.getElementById("attractionOpen").innerHTML = data.attractionsOpen.map(card).join("");
    document.getElementById("attractionClosed").innerHTML =
      data.attractionsClosed.length
        ? data.attractionsClosed.map(card).join("")
        : '<article class="info-card"><p>このパークで発表されている主な休止はありません（目安）。当日は公式アプリでご確認ください。</p></article>';
  }

  function renderShows() {
    document.getElementById("showList").innerHTML =
      PARK_DATA[currentPark].shows.map(function (s) {
        return (
          '<article class="show-item">' +
            '<div class="show-time">' + esc(s.time) + "</div>" +
            "<div><h4>" + esc(s.name) + "</h4><p>" + esc(s.place) + "｜" + esc(s.note) + "</p></div>" +
          "</article>"
        );
      }).join("");
  }

  function renderAll() {
    renderFoods();
    renderBookmarks();
    renderRestaurants();
    renderAttractions();
    renderShows();
  }

  document.querySelectorAll(".park-tab").forEach(function (tab) {
    tab.addEventListener("click", function () {
      document.querySelectorAll(".park-tab").forEach(function (t) {
        t.classList.remove("is-active");
      });
      tab.classList.add("is-active");
      currentPark = tab.getAttribute("data-park");
      renderAll();
    });
  });

  document.getElementById("foodSearch").addEventListener("input", renderFoods);

  document.querySelectorAll("#foodFilters .chip").forEach(function (chip) {
    chip.addEventListener("click", function () {
      document.querySelectorAll("#foodFilters .chip").forEach(function (c) {
        c.classList.remove("is-active");
      });
      chip.classList.add("is-active");
      currentFilter = chip.getAttribute("data-filter");
      renderFoods();
    });
  });

  renderAll();
})();
