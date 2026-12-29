/* ==========================================================================
   Healthy Tiffin Box Planner — Vanilla JavaScript (Zero Build Dependencies)
   Equal credit: CMR School, Kundapally & Powered by Oroindia.com
   ========================================================================== */

(function () {
  "use strict";

  var STORAGE_KEY = "healthyTiffinWeek_v1";
  var DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];
  var DAY_NAMES = {
    Mon: "Monday’s Tiffin Box",
    Tue: "Tuesday’s Tiffin Box",
    Wed: "Wednesday’s Tiffin Box",
    Thu: "Thursday’s Tiffin Box",
    Fri: "Friday’s Tiffin Box",
  };
  var SLOT_META = {
    main: { label: "Main / Base", hint: "Pick a grain, idli, roll, or rice dish" },
    protein: { label: "Protein & Side", hint: "Pick pulses, paneer, curd, or egg" },
    veggie: { label: "Veggie / Crunch", hint: "Pick fresh salad sticks, slaw, or corn" },
    treat: { label: "Fruit / Treat", hint: "Pick whole fruit, makhana, or snack" },
  };
  var SLOT_ORDER = ["main", "protein", "veggie", "treat"];
  var METER_MAX_GRAMS = 30;

  /* ------------------------------------------------------------------------
     Food Pantry Catalog (Household school-portion estimates)
     ------------------------------------------------------------------------ */
  var ITEMS = [
    // Main / Base
    {
      id: "mini-idli",
      name: "Mini Vegetable Idlis",
      slot: "main",
      category: "main",
      portion: "4 small pieces + mint chutney",
      addedSugar: 0.5,
      totalSugar: 1.5,
      protein: 5,
      fibre: 3,
      kcal: 165,
      icon: "grain",
    },
    {
      id: "paneer-roll",
      name: "Whole-Wheat Paneer Wrap",
      slot: "main",
      category: "main",
      portion: "1 medium roti roll",
      addedSugar: 0.5,
      totalSugar: 2.0,
      protein: 11,
      fibre: 4,
      kcal: 255,
      icon: "wrap",
    },
    {
      id: "lemon-poha",
      name: "Vegetable Lemon Poha",
      slot: "main",
      category: "main",
      portion: "1 small steel bowl",
      addedSugar: 0.0,
      totalSugar: 1.5,
      protein: 4,
      fibre: 3,
      kcal: 190,
      icon: "bowl",
    },
    {
      id: "ragi-dosa",
      name: "Ragi Dosa Fold",
      slot: "main",
      category: "main",
      portion: "2 thin folds",
      addedSugar: 0.0,
      totalSugar: 1.0,
      protein: 4,
      fibre: 4,
      kcal: 175,
      icon: "wrap",
    },
    {
      id: "curd-rice",
      name: "Tempered Curd Rice",
      slot: "main",
      category: "main",
      portion: "1 cup with mustard & curry leaf",
      addedSugar: 0.0,
      totalSugar: 3.0,
      protein: 6,
      fibre: 1,
      kcal: 215,
      icon: "bowl",
    },
    {
      id: "dal-khichdi",
      name: "Moong Dal Khichdi",
      slot: "main",
      category: "main",
      portion: "1 small bowl + spoon ghee",
      addedSugar: 0.0,
      totalSugar: 1.5,
      protein: 8,
      fibre: 4,
      kcal: 225,
      icon: "bowl",
    },
    {
      id: "choco-sandwich",
      name: "Choco Spread Bread",
      slot: "main",
      category: "packaged",
      portion: "2 white-bread slices",
      addedSugar: 14.0,
      totalSugar: 16.0,
      protein: 4,
      fibre: 1,
      kcal: 270,
      icon: "packet",
      swapTo: "paneer-roll",
      swapReason: "Sweetened spreads add around 3.5 tsp of added sugar before the lunch break even begins.",
    },

    // Protein & Side
    {
      id: "roasted-chana",
      name: "Spiced Roasted Chana",
      slot: "protein",
      category: "protein",
      portion: "1 generous handful (30 g)",
      addedSugar: 0.0,
      totalSugar: 1.0,
      protein: 6,
      fibre: 5,
      kcal: 110,
      icon: "protein",
    },
    {
      id: "sprouts-chaat",
      name: "Moong Sprouts Chaat",
      slot: "protein",
      category: "protein",
      portion: "½ bowl with lemon & jeera",
      addedSugar: 0.0,
      totalSugar: 1.5,
      protein: 7,
      fibre: 4,
      kcal: 95,
      icon: "protein",
    },
    {
      id: "plain-curd",
      name: "Homemade Curd Katori",
      slot: "protein",
      category: "protein",
      portion: "100 g plain with roasted jeera",
      addedSugar: 0.0,
      totalSugar: 3.5,
      protein: 4,
      fibre: 0,
      kcal: 65,
      icon: "bowl",
    },
    {
      id: "boiled-egg",
      name: "Boiled Egg & Pepper",
      slot: "protein",
      category: "protein",
      portion: "1 egg halved",
      addedSugar: 0.0,
      totalSugar: 0.5,
      protein: 6,
      fibre: 0,
      kcal: 78,
      icon: "protein",
    },
    {
      id: "paneer-cubes",
      name: "Herbed Paneer Cubes",
      slot: "protein",
      category: "protein",
      portion: "45 g lightly tossed",
      addedSugar: 0.0,
      totalSugar: 1.0,
      protein: 8,
      fibre: 0,
      kcal: 120,
      icon: "protein",
    },
    {
      id: "flavoured-yogurt",
      name: "Flavoured Yoghurt Cup",
      slot: "protein",
      category: "packaged",
      portion: "100 g fruit-flavoured cup",
      addedSugar: 11.0,
      totalSugar: 15.0,
      protein: 3,
      fibre: 0,
      kcal: 115,
      icon: "packet",
      swapTo: "plain-curd",
      swapReason: "Plain homemade curd skips nearly 3 tsp of added syrup found in sweetened fruit cups.",
    },

    // Veggie / Crunch
    {
      id: "cucumber-carrot",
      name: "Cucumber & Carrot Sticks",
      slot: "veggie",
      category: "veggie",
      portion: "1 cup crisp batons + lemon",
      addedSugar: 0.0,
      totalSugar: 2.5,
      protein: 1,
      fibre: 2,
      kcal: 30,
      icon: "veggie",
    },
    {
      id: "steamed-corn",
      name: "Steamed Sweet Corn",
      slot: "veggie",
      category: "veggie",
      portion: "½ bowl with mild pepper",
      addedSugar: 0.0,
      totalSugar: 3.0,
      protein: 2,
      fibre: 2,
      kcal: 70,
      icon: "veggie",
    },
    {
      id: "beet-slaw",
      name: "Beetroot & Coconut Slaw",
      slot: "veggie",
      category: "veggie",
      portion: "½ small bowl grated",
      addedSugar: 0.0,
      totalSugar: 3.5,
      protein: 1,
      fibre: 3,
      kcal: 55,
      icon: "veggie",
    },
    {
      id: "tomato-peppers",
      name: "Cherry Tomatoes & Capsicum",
      slot: "veggie",
      category: "veggie",
      portion: "½ cup bite-size pieces",
      addedSugar: 0.0,
      totalSugar: 2.0,
      protein: 1,
      fibre: 2,
      kcal: 25,
      icon: "veggie",
    },
    {
      id: "roasted-peanuts",
      name: "Dry-Roasted Peanuts",
      slot: "veggie",
      category: "veggie",
      portion: "2 tbsp lightly salted",
      addedSugar: 0.0,
      totalSugar: 1.0,
      protein: 5,
      fibre: 2,
      kcal: 110,
      icon: "grain",
    },
    {
      id: "tomato-ketchup",
      name: "Sweet Ketchup Sachet Pair",
      slot: "veggie",
      category: "packaged",
      portion: "2 small packets (30 g)",
      addedSugar: 7.0,
      totalSugar: 7.5,
      protein: 0,
      fibre: 0,
      kcal: 35,
      icon: "packet",
      swapTo: "cucumber-carrot",
      swapReason: "Two sauce sachets quietly add almost 2 tsp of sugar with no fibre.",
    },

    // Fruit / Treat
    {
      id: "guava-pom",
      name: "Guava & Pomegranate Cup",
      slot: "treat",
      category: "treat",
      portion: "1 cup fresh seasonal mix",
      addedSugar: 0.0,
      totalSugar: 9.0,
      protein: 2,
      fibre: 5,
      kcal: 78,
      icon: "fruit",
    },
    {
      id: "apple-seeds",
      name: "Apple Slices & Pumpkin Seeds",
      slot: "treat",
      category: "treat",
      portion: "½ crisp apple + 1 tbsp seeds",
      addedSugar: 0.0,
      totalSugar: 9.5,
      protein: 3,
      fibre: 3,
      kcal: 95,
      icon: "fruit",
    },
    {
      id: "roasted-makhana",
      name: "Roasted Foxnuts (Makhana)",
      slot: "treat",
      category: "treat",
      portion: "1 cup lightly turmeric-toasted",
      addedSugar: 0.0,
      totalSugar: 0.5,
      protein: 3,
      fibre: 2,
      kcal: 90,
      icon: "grain",
    },
    {
      id: "date-laddoo",
      name: "Date-Sesame Energy Bite",
      slot: "treat",
      category: "treat",
      portion: "1 homemade bite (no sugar)",
      addedSugar: 1.0,
      totalSugar: 7.0,
      protein: 2,
      fibre: 2,
      kcal: 85,
      icon: "fruit",
    },
    {
      id: "cream-biscuits",
      name: "Cream Biscuit Pack",
      slot: "treat",
      category: "packaged",
      portion: "1 small sleeve (4 biscuits)",
      addedSugar: 13.0,
      totalSugar: 13.5,
      protein: 2,
      fibre: 0,
      kcal: 195,
      icon: "packet",
      swapTo: "roasted-makhana",
      swapReason: "Swapping cream biscuits for roasted makhana drops added sugar by 13 g (over 3 tsp).",
    },
    {
      id: "juice-tetra",
      name: "Mango Juice Tetra Pack",
      slot: "treat",
      category: "packaged",
      portion: "200 ml sweetened drink",
      addedSugar: 19.0,
      totalSugar: 22.0,
      protein: 0,
      fibre: 0,
      kcal: 112,
      icon: "packet",
      swapTo: "guava-pom",
      swapReason: "A 200 ml juice box holds almost 5 tsp of sugar with zero fruit fibre. Sliced guava hydrates better.",
    },
  ];

  var ITEM_MAP = {};
  ITEMS.forEach(function (item) {
    ITEM_MAP[item.id] = item;
  });

  /* ------------------------------------------------------------------------
     Presets (Shared across Home Preview & Planner)
     ------------------------------------------------------------------------ */
  var PRESETS = {
    "idli-chana": {
      label: "Idli & Chana Box",
      note: "Soft steamed idlis paired with roasted chana, crisp sticks, and guava deliver steady focus with under half a teaspoon of added sugar.",
      slots: {
        main: "mini-idli",
        protein: "roasted-chana",
        veggie: "cucumber-carrot",
        treat: "guava-pom",
      },
      water: true,
    },
    "paneer-wrap": {
      label: "Spinach Paneer Roll Box",
      note: "Protein-rich paneer wrap with plain curd, beetroot slaw, and apple wedges keeps added sugar at 0.5 g while packing 19 g of protein.",
      slots: {
        main: "paneer-roll",
        protein: "plain-curd",
        veggie: "beet-slaw",
        treat: "apple-seeds",
      },
      water: true,
    },
    "fruit-crunch": {
      label: "Guava & Poha Break Box",
      note: "A zero-added-sugar short-break combination combining light lemon poha, moong sprouts, steamed corn, and seasonal fruit.",
      slots: {
        main: "lemon-poha",
        protein: "sprouts-chaat",
        veggie: "steamed-corn",
        treat: "guava-pom",
      },
      water: true,
    },
    "curd-rice": {
      label: "Cool Curd Rice Box",
      note: "Comforting lunch for warm school days: tempered curd rice, boiled egg or paneer, crunchy peppers, and roasted makhana.",
      slots: {
        main: "curd-rice",
        protein: "paneer-cubes",
        veggie: "tomato-peppers",
        treat: "roasted-makhana",
      },
      water: true,
    },
    "packaged-watch": {
      label: "Packaged Snack Test",
      note: "Notice how fast the sugar meter climbs when a flavoured yoghurt cup and cream biscuits replace fresh homemade compartments.",
      slots: {
        main: "choco-sandwich",
        protein: "flavoured-yogurt",
        veggie: "tomato-ketchup",
        treat: "cream-biscuits",
      },
      water: false,
    },
  };

  /* ------------------------------------------------------------------------
     Label Guide Comparisons & Hidden Sugar Aliases
     ------------------------------------------------------------------------ */
  var COMPARISONS = {
    "juice-guava": {
      left: {
        name: "Packaged Fruit Juice",
        serving: "200 ml tetra pack",
        sugar: 19,
        note: "Often made from juice concentrate plus added sugar syrup. Zero pulp fibre means sugar absorbs rapidly during class.",
      },
      right: {
        name: "Fresh Sliced Guava",
        serving: "1 medium fruit",
        sugar: 0,
        note: "Zero added sugar (about 6 g natural fruit sugar wrapped inside 5 g of crunchy fibre) plus vitamin C.",
      },
    },
    "biscuit-makhana": {
      left: {
        name: "Cream Biscuit Sleeve",
        serving: "4 biscuits (~40 g)",
        sugar: 13,
        note: "Refined flour, palm oil, and icing sugar push energy up quickly and leave kids hungry again within an hour.",
      },
      right: {
        name: "Roasted Makhana",
        serving: "1 cup toasted (20 g)",
        sugar: 0,
        note: "Crisp, savoury crunch toasted in a teaspoon of ghee with turmeric and mild pepper—0 g added sugar.",
      },
    },
    "yogurt-curd": {
      left: {
        name: "Flavoured Yoghurt Cup",
        serving: "100 g fruit cup",
        sugar: 11,
        note: "Most strawberry and mango cups rely on sweetened fruit preserve rather than whole diced fruit.",
      },
      right: {
        name: "Homemade Curd",
        serving: "100 g plain katori",
        sugar: 0,
        note: "Naturally cool and creamy with zero added sugar. Stir in roasted jeera or fresh pomegranate seeds if desired.",
      },
    },
    "spread-paneer": {
      left: {
        name: "Choco Spread Sandwich",
        serving: "2 white-bread slices",
        sugar: 14,
        note: "Sugar is usually the very first ingredient on hazelnut-cocoa spread jars, ahead of nuts and cocoa.",
      },
      right: {
        name: "Paneer Mint Roll",
        serving: "1 whole-wheat roll",
        sugar: 0.5,
        note: "Delivers lasting protein and steady whole-grain energy with fresh coriander-mint chutney.",
      },
    },
  };

  var SUGAR_ALIASES = [
    {
      term: "Glucose syrup",
      group: "Syrup",
      found: "Biscuits, jelly sweets, fruit bars",
      note: "Fast-absorbing liquid sugar added for sweetness and chewiness.",
    },
    {
      term: "Maltodextrin",
      group: "Dry",
      found: "Health drinks, instant mixes, crisps",
      note: "Highly refined starch powder that raises blood sugar quickly.",
    },
    {
      term: "Invert sugar syrup",
      group: "Syrup",
      found: "Cakes, bakery buns, packaged cookies",
      note: "Liquid blend of glucose and fructose used to keep baked packs soft.",
    },
    {
      term: "Fruit juice concentrate",
      group: "Concentrate",
      found: "Tetra-pack juices, gummies, granola",
      note: "Water removed until thick and sweet, stripping out most whole-fruit fibre.",
    },
    {
      term: "Corn syrup solids",
      group: "Syrup",
      found: "Drink powders, creamers, coated snacks",
      note: "Concentrated sweetener derived from starch; counts as added sugar.",
    },
    {
      term: "Dextrose / Sucrose",
      group: "Dry",
      found: "Flavoured milk, energy powders, wafers",
      note: "Chemical names for simple table sugar and glucose.",
    },
    {
      term: "Liquid jaggery / Cane syrup",
      group: "Concentrate",
      found: "“No refined sugar” bars and biscuits",
      note: "Still acts as free sugar in the body—portion matters just like white sugar.",
    },
    {
      term: "Brown rice syrup",
      group: "Syrup",
      found: "Breakfast bars, cereal clusters",
      note: "Often marketed as wholesome, yet concentrated in simple glucose.",
    },
  ];

  /* ------------------------------------------------------------------------
     Helper Functions (Safe SVG Icons, Level Classification, Motion)
     ------------------------------------------------------------------------ */
  function createIconSvg(kind) {
    var paths = {
      grain: '<circle cx="12" cy="12" r="7"></circle><path d="M9 12h6M12 9v6"></path>',
      wrap: '<rect x="5" y="7" width="14" height="10" rx="5"></rect><path d="M9 7v10"></path>',
      bowl: '<path d="M4 11h16a8 8 0 0 1-16 0Z"></path><path d="M8 7c0-1 1-2 2-2M13 7c0-1 1-2 2-2"></path>',
      protein: '<ellipse cx="12" cy="12" rx="6" ry="8"></ellipse><circle cx="12" cy="13" r="2.2"></circle>',
      veggie: '<path d="M6 18 18 6"></path><path d="M9 7c4 0 8 4 8 8-4 0-8-4-8-8Z"></path>',
      fruit: '<circle cx="12" cy="13" r="6"></circle><path d="M12 7c0-2 2-3 4-3"></path>',
      packet: '<rect x="6" y="4" width="12" height="16" rx="2"></rect><path d="M9 10h6M9 14h4"></path>',
    };
    return (
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      (paths[kind] || paths.bowl) +
      "</svg>"
    );
  }

  function getLevel(grams, mode) {
    var lowMax = mode === "total" ? 14 : 8;
    var midMax = mode === "total" ? 24 : 18;
    if (grams <= lowMax) return "low";
    if (grams <= midMax) return "mid";
    return "high";
  }

  function getStatusLabel(level, context) {
    if (context === "compare") {
      if (level === "low") return "Low sugar · Smart swap";
      if (level === "mid") return "Moderate sugar · Watch size";
      return "High sugar · Limit daily";
    }
    if (level === "low") return "Low sugar · Steady energy";
    if (level === "mid") return "Moderate sugar · Watch portions";
    return "High sugar · Consider a swap";
  }

  function fmtNum(val, decimals) {
    var d = typeof decimals === "number" ? decimals : 1;
    return Number(val || 0).toFixed(d);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showToast(msg) {
    var el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-visible");
    window.clearTimeout(showToast._timer);
    showToast._timer = window.setTimeout(function () {
      el.classList.remove("is-visible");
    }, 2400);
  }

  /* Smooth eased numeric counter + compositor-only meter bar & pointer motion */
  var meterAnimations = {};

  function updateSugarMeter(cfg) {
    var targetVal = Math.max(0, Number(cfg.grams) || 0);
    var ratio = Math.min(1, targetVal / METER_MAX_GRAMS);
    var level = cfg.level || getLevel(targetVal, cfg.mode);
    var pct = (ratio * 100).toFixed(2) + "%";

    if (cfg.fillEl) {
      cfg.fillEl.setAttribute("data-level", level);
      cfg.fillEl.style.transform = "scaleX(" + ratio.toFixed(4) + ")";
    }
    if (cfg.pointerEl) {
      cfg.pointerEl.style.transform = "translateX(" + pct + ")";
    }
    if (cfg.statusEl) {
      cfg.statusEl.setAttribute("data-level", level);
      cfg.statusEl.textContent = cfg.statusText || getStatusLabel(level, cfg.context);
    }

    // Animated teaspoon count
    var tsp = targetVal / 4;
    if (cfg.spoonTextEl) {
      cfg.spoonTextEl.textContent = fmtNum(tsp, 1) + (cfg.spoonSuffix || " tsp");
    }
    if (cfg.spoonRowEl) {
      var pipCount = Math.min(8, Math.round(tsp));
      var html = "";
      for (var i = 0; i < pipCount; i++) {
        html +=
          '<span class="spoon-pip" data-level="' +
          level +
          '" style="animation-delay:' +
          i * 35 +
          'ms">' +
          '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
          '<path d="M12 2a4 5 0 0 0-1.2 9.85V21a1.2 1.2 0 1 0 2.4 0v-9.15A4 5 0 0 0 12 2Z"/></svg></span>';
      }
      cfg.spoonRowEl.innerHTML = html;
    }

    // Smooth numeric readout interpolation
    if (cfg.valueEl) {
      var key = cfg.valueEl.id || "default";
      if (meterAnimations[key]) {
        window.cancelAnimationFrame(meterAnimations[key]);
      }
      var startVal = parseFloat(cfg.valueEl.textContent) || 0;
      var prefersReduced =
        window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced || Math.abs(targetVal - startVal) < 0.05) {
        cfg.valueEl.textContent = fmtNum(targetVal, 1);
        return;
      }
      var duration = 420;
      var startTime = window.performance.now();
      function tick(now) {
        var progress = Math.min(1, (now - startTime) / duration);
        var eased = 1 - Math.pow(1 - progress, 3);
        var current = startVal + (targetVal - startVal) * eased;
        cfg.valueEl.textContent = fmtNum(current, 1);
        if (progress < 1) {
          meterAnimations[key] = window.requestAnimationFrame(tick);
        } else {
          cfg.valueEl.textContent = fmtNum(targetVal, 1);
        }
      }
      meterAnimations[key] = window.requestAnimationFrame(tick);
    }
  }

  function computeTotals(slotMap) {
    var totals = {
      addedSugar: 0,
      totalSugar: 0,
      protein: 0,
      fibre: 0,
      kcal: 0,
      filled: 0,
      packaged: [],
    };
    SLOT_ORDER.forEach(function (slotKey) {
      var itemId = slotMap && slotMap[slotKey];
      var item = itemId ? ITEM_MAP[itemId] : null;
      if (!item) return;
      totals.filled += 1;
      totals.addedSugar += item.addedSugar;
      totals.totalSugar += item.totalSugar;
      totals.protein += item.protein;
      totals.fibre += item.fibre;
      totals.kcal += item.kcal;
      if (item.category === "packaged") {
        totals.packaged.push(item);
      }
    });
    return totals;
  }

  /* ------------------------------------------------------------------------
     Global Init: Mobile Menu + Resilient Image Fallbacks
     ------------------------------------------------------------------------ */
  function initSharedChrome() {
    var toggle = document.getElementById("menu-toggle");
    var nav = document.getElementById("primary-nav");
    if (toggle && nav) {
      toggle.addEventListener("click", function () {
        var isOpen = nav.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", String(isOpen));
      });
      document.addEventListener("keydown", function (ev) {
        if (ev.key === "Escape" && nav.classList.contains("is-open")) {
          nav.classList.remove("is-open");
          toggle.setAttribute("aria-expanded", "false");
          toggle.focus();
        }
      });
    }

    var imgs = document.querySelectorAll("[data-img-fallback]");
    imgs.forEach(function (img) {
      var wrap = img.closest("[data-fallback-wrap]");
      if (!wrap) return;
      function markBroken() {
        wrap.classList.add("is-broken");
      }
      img.addEventListener("error", markBroken);
      if (img.complete && img.naturalWidth === 0) {
        markBroken();
      }
    });
  }

  /* ------------------------------------------------------------------------
     HOME PAGE (index.html)
     ------------------------------------------------------------------------ */
  function initHomePage() {
    var tray = document.getElementById("home-preview-tray");
    if (!tray) return;

    var presetBtns = document.querySelectorAll("[data-home-preset]");
    var noteEl = document.getElementById("home-preview-note");
    var proteinEl = document.getElementById("home-protein");
    var fibreEl = document.getElementById("home-fibre");
    var kcalEl = document.getElementById("home-kcal");
    var loadLink = document.getElementById("home-load-link");

    function renderHomePreset(presetKey) {
      var preset = PRESETS[presetKey] || PRESETS["idli-chana"];
      presetBtns.forEach(function (btn) {
        btn.setAttribute("aria-pressed", String(btn.dataset.homePreset === presetKey));
      });

      var html = "";
      SLOT_ORDER.forEach(function (slotKey) {
        var item = ITEM_MAP[preset.slots[slotKey]];
        if (!item) return;
        html +=
          '<div class="mini-slot is-swapping">' +
          '<span class="mini-slot-label">' +
          escapeHtml(SLOT_META[slotKey].label) +
          "</span>" +
          '<span class="mini-slot-name">' +
          escapeHtml(item.name) +
          "</span>" +
          '<span class="mini-slot-sugar tabular">' +
          fmtNum(item.addedSugar, 1) +
          " g added sugar</span>" +
          "</div>";
      });
      tray.innerHTML = html;
      window.requestAnimationFrame(function () {
        tray.querySelectorAll(".mini-slot").forEach(function (el) {
          el.classList.remove("is-swapping");
        });
      });

      var totals = computeTotals(preset.slots);
      updateSugarMeter({
        grams: totals.addedSugar,
        mode: "added",
        valueEl: document.getElementById("home-sugar-value"),
        fillEl: document.getElementById("home-meter-fill"),
        pointerEl: document.getElementById("home-meter-pointer"),
        statusEl: document.getElementById("home-sugar-status"),
        spoonTextEl: document.getElementById("home-spoon-text"),
        spoonRowEl: document.getElementById("home-spoon-row"),
      });

      if (noteEl) noteEl.textContent = preset.note;
      if (proteinEl) proteinEl.textContent = totals.protein + " g";
      if (fibreEl) fibreEl.textContent = totals.fibre + " g";
      if (kcalEl) kcalEl.textContent = String(totals.kcal);
      if (loadLink) loadLink.href = "planner.html?preset=" + encodeURIComponent(presetKey);
    }

    presetBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        renderHomePreset(btn.dataset.homePreset);
      });
    });

    // Slight defer so initial sugar meter visibly animates into position
    window.setTimeout(function () {
      renderHomePreset("idli-chana");
    }, 80);
  }

  /* ------------------------------------------------------------------------
     PLANNER PAGE (planner.html)
     ------------------------------------------------------------------------ */
  function createDefaultWeek() {
    return {
      Mon: { slots: Object.assign({}, PRESETS["idli-chana"].slots), water: true },
      Tue: { slots: Object.assign({}, PRESETS["paneer-wrap"].slots), water: true },
      Wed: { slots: Object.assign({}, PRESETS["fruit-crunch"].slots), water: true },
      Thu: { slots: { main: null, protein: null, veggie: null, treat: null }, water: true },
      Fri: { slots: { main: null, protein: null, veggie: null, treat: null }, water: true },
    };
  }

  function loadWeek() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultWeek();
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return createDefaultWeek();
      DAYS.forEach(function (d) {
        if (!parsed[d] || !parsed[d].slots) {
          parsed[d] = { slots: { main: null, protein: null, veggie: null, treat: null }, water: true };
        }
      });
      return parsed;
    } catch (e) {
      return createDefaultWeek();
    }
  }

  function saveWeek(week) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(week));
    } catch (e) {
      // Ignore storage quota issues quietly
    }
  }

  function initPlannerPage() {
    var tiffinGrid = document.getElementById("tiffin-grid");
    if (!tiffinGrid) return;

    var week = loadWeek();
    var activeDay = "Mon";
    var selectedSlot = "main";
    var sugarMode = "added";
    var activeFilter = "all";
    var searchTerm = "";
    var activeSwapSuggestion = null;

    var dayButtons = document.querySelectorAll("[data-day]");
    var sugarModeBtns = document.querySelectorAll("[data-sugar-mode]");
    var filterBtns = document.querySelectorAll("[data-filter]");
    var searchInput = document.getElementById("pantry-search");
    var pantryList = document.getElementById("pantry-list");
    var activeDayLabel = document.getElementById("active-day-label");
    var selectedSlotHint = document.getElementById("selected-slot-hint");
    var waterCheck = document.getElementById("water-check");
    var presetSelect = document.getElementById("preset-select");
    var clearBoxBtn = document.getElementById("clear-box-btn");
    var printBoxBtn = document.getElementById("print-box-btn");
    var printHeaderBtn = document.getElementById("print-header-btn");
    var fillWeekBtn = document.getElementById("fill-week-btn");
    var weekGrid = document.getElementById("week-grid");
    var swapBox = document.getElementById("planner-swap-box");
    var swapTitle = document.getElementById("swap-title");
    var swapDesc = document.getElementById("swap-desc");
    var applySwapBtn = document.getElementById("apply-swap-btn");
    var sugarUnitEl = document.getElementById("planner-sugar-unit");

    // Check URL query ?preset=...
    var params = new URLSearchParams(window.location.search);
    var urlPreset = params.get("preset");
    if (urlPreset && PRESETS[urlPreset]) {
      week[activeDay] = {
        slots: Object.assign({}, PRESETS[urlPreset].slots),
        water: PRESETS[urlPreset].water,
      };
      saveWeek(week);
      showToast("Loaded " + PRESETS[urlPreset].label);
    }

    function getCurrentBox() {
      return week[activeDay];
    }

    function packItemIntoSlot(slotKey, itemId) {
      var item = ITEM_MAP[itemId];
      if (!item) return;
      week[activeDay].slots[slotKey] = itemId;
      saveWeek(week);
      renderSlots(slotKey);
      renderSummaryAndMeter();
      renderWeekGrid();
      showToast("Packed " + item.name + " into " + SLOT_META[slotKey].label);
    }

    function renderSlots(popSlotKey) {
      var box = getCurrentBox();
      if (activeDayLabel) activeDayLabel.textContent = DAY_NAMES[activeDay];
      if (selectedSlotHint) {
        selectedSlotHint.textContent = "Active slot: " + SLOT_META[selectedSlot].label;
      }
      if (waterCheck) waterCheck.checked = Boolean(box.water);

      var slotButtons = tiffinGrid.querySelectorAll(".tiffin-slot");
      slotButtons.forEach(function (slotBtn) {
        var slotKey = slotBtn.dataset.slot;
        var itemId = box.slots[slotKey];
        var item = itemId ? ITEM_MAP[itemId] : null;
        slotBtn.classList.toggle("is-selected", slotKey === selectedSlot);
        slotBtn.classList.toggle("is-filled", Boolean(item));
        slotBtn.classList.remove("is-pop");
        if (popSlotKey === slotKey) {
          void slotBtn.offsetWidth;
          slotBtn.classList.add("is-pop");
        }

        if (!item) {
          slotBtn.innerHTML =
            '<div class="slot-top">' +
            '<span class="slot-title-tag">' +
            escapeHtml(SLOT_META[slotKey].label) +
            "</span>" +
            "</div>" +
            '<div class="slot-empty">' +
            '<span class="slot-empty-title">Empty compartment</span>' +
            '<span class="slot-empty-hint">' +
            escapeHtml(SLOT_META[slotKey].hint) +
            "</span>" +
            "</div>" +
            '<div class="slot-bottom"><span>Tap or drop food card here</span></div>';
        } else {
          var sVal = sugarMode === "added" ? item.addedSugar : item.totalSugar;
          var sLevel = item.category === "packaged" ? "high" : sVal > 8 ? "mid" : "low";
          slotBtn.innerHTML =
            '<div class="slot-top">' +
            '<span class="slot-title-tag">' +
            escapeHtml(SLOT_META[slotKey].label) +
            "</span>" +
            '<span role="button" tabindex="0" class="slot-remove" data-remove-slot="' +
            slotKey +
            '" aria-label="Remove ' +
            escapeHtml(item.name) +
            '">&times;</span>' +
            "</div>" +
            '<div class="slot-filled-body">' +
            '<span class="food-glyph" data-tone="' +
            sLevel +
            '">' +
            createIconSvg(item.icon) +
            "</span>" +
            "<div>" +
            '<div class="slot-dish-name">' +
            escapeHtml(item.name) +
            "</div>" +
            '<div class="slot-dish-portion">' +
            escapeHtml(item.portion) +
            "</div>" +
            "</div>" +
            "</div>" +
            '<div class="slot-bottom">' +
            '<span class="tabular">' +
            item.protein +
            " g protein · " +
            item.fibre +
            " g fibre</span>" +
            '<span class="slot-sugar-note tabular" data-level="' +
            sLevel +
            '">' +
            fmtNum(sVal, 1) +
            " g sugar</span>" +
            "</div>";
        }
      });
    }

    function renderSummaryAndMeter() {
      var totals = computeTotals(getCurrentBox().slots);
      var displaySugar = sugarMode === "added" ? totals.addedSugar : totals.totalSugar;
      var level = getLevel(displaySugar, sugarMode);

      if (sugarUnitEl) {
        sugarUnitEl.textContent =
          sugarMode === "added" ? "g added sugar" : "g total sugar (incl. fruit)";
      }

      updateSugarMeter({
        grams: displaySugar,
        mode: sugarMode,
        level: level,
        valueEl: document.getElementById("planner-sugar-value"),
        fillEl: document.getElementById("planner-meter-fill"),
        pointerEl: document.getElementById("planner-meter-pointer"),
        statusEl: document.getElementById("planner-sugar-status"),
        spoonTextEl: document.getElementById("planner-spoon-text"),
        spoonRowEl: document.getElementById("planner-spoon-row"),
      });

      var pEl = document.getElementById("planner-protein");
      var fEl = document.getElementById("planner-fibre");
      var kEl = document.getElementById("planner-kcal");
      var cEl = document.getElementById("planner-slots-count");
      if (pEl) pEl.textContent = totals.protein + " g";
      if (fEl) fEl.textContent = totals.fibre + " g";
      if (kEl) kEl.textContent = String(totals.kcal);
      if (cEl) cEl.textContent = totals.filled + " / 4";

      // Smart Swap Recommendation
      activeSwapSuggestion = null;
      if (totals.packaged.length > 0) {
        var pkg = totals.packaged[0];
        var replacement = pkg.swapTo ? ITEM_MAP[pkg.swapTo] : null;
        if (replacement) {
          activeSwapSuggestion = { fromSlot: pkg.slot, toItem: replacement, fromItem: pkg };
        }
        swapBox.setAttribute("data-level", level === "low" ? "mid" : level);
        swapTitle.textContent = "Smart swap for " + pkg.name;
        swapDesc.textContent =
          pkg.swapReason + (replacement ? " Try " + replacement.name + " instead." : "");
        applySwapBtn.hidden = !replacement;
      } else if (totals.filled === 0) {
        swapBox.setAttribute("data-level", "low");
        swapTitle.textContent = "Ready to pack";
        swapDesc.textContent =
          "Pick any dish card on the right to fill your four stainless-steel compartments.";
        applySwapBtn.hidden = true;
      } else {
        swapBox.setAttribute("data-level", "low");
        swapTitle.textContent = "Balanced home-packed box";
        swapDesc.textContent =
          "Zero packaged high-sugar watches detected. Plain water in the steel bottle keeps lunch light and steady.";
        applySwapBtn.hidden = true;
      }
    }

    function renderPantry() {
      var q = searchTerm.trim().toLowerCase();
      var filtered = ITEMS.filter(function (item) {
        var matchesFilter =
          activeFilter === "all" ||
          (activeFilter === "packaged"
            ? item.category === "packaged"
            : item.slot === activeFilter);
        var matchesSearch =
          !q ||
          item.name.toLowerCase().indexOf(q) !== -1 ||
          item.portion.toLowerCase().indexOf(q) !== -1;
        return matchesFilter && matchesSearch;
      });

      if (filtered.length === 0) {
        pantryList.innerHTML =
          '<div class="empty-state">No dishes match that search. Clear the filter or try words like idli, curd, guava, or biscuit.</div>';
        return;
      }

      var html = "";
      filtered.forEach(function (item) {
        var sVal = sugarMode === "added" ? item.addedSugar : item.totalSugar;
        var tone = item.category === "packaged" ? "high" : sVal > 8 ? "mid" : "low";
        html +=
          '<div class="dish-card" draggable="true" data-drag-item="' +
          item.id +
          '">' +
          '<div class="dish-info">' +
          '<span class="food-glyph" data-tone="' +
          tone +
          '">' +
          createIconSvg(item.icon) +
          "</span>" +
          "<div>" +
          '<div class="dish-name">' +
          escapeHtml(item.name) +
          "</div>" +
          '<div class="dish-meta tabular">' +
          escapeHtml(SLOT_META[item.slot].label) +
          " · " +
          fmtNum(sVal, 1) +
          " g sugar" +
          (item.category === "packaged" ? " · Packaged watch" : "") +
          "</div>" +
          "</div>" +
          "</div>" +
          '<button type="button" class="dish-pack-btn" data-pack-item="' +
          item.id +
          '">Pack</button>' +
          "</div>";
      });
      pantryList.innerHTML = html;
    }

    function renderWeekGrid() {
      if (!weekGrid) return;
      var html = "";
      DAYS.forEach(function (day) {
        var box = week[day];
        var totals = computeTotals(box.slots);
        var level = getLevel(totals.addedSugar, "added");
        var summaryNames = SLOT_ORDER.map(function (s) {
          return box.slots[s] && ITEM_MAP[box.slots[s]]
            ? ITEM_MAP[box.slots[s]].name
            : null;
        }).filter(Boolean);
        html +=
          '<button type="button" class="day-summary-card' +
          (day === activeDay ? " is-active" : "") +
          '" data-jump-day="' +
          day +
          '">' +
          '<div class="day-summary-head">' +
          '<span class="day-summary-name">' +
          day +
          "</span>" +
          '<span class="day-summary-sugar tabular" style="color: var(--sugar-' +
          level +
          ')">' +
          fmtNum(totals.addedSugar, 1) +
          " g</span>" +
          "</div>" +
          '<div class="day-summary-items">' +
          (summaryNames.length
            ? summaryNames
                .map(function (n) {
                  return "<span>" + escapeHtml(n) + "</span>";
                })
                .join("")
            : "<span>No slots packed yet</span>") +
          "</div>" +
          "</button>";
      });
      weekGrid.innerHTML = html;
    }

    function switchDay(day) {
      activeDay = day;
      dayButtons.forEach(function (b) {
        b.setAttribute("aria-pressed", String(b.dataset.day === day));
      });
      renderSlots();
      renderSummaryAndMeter();
      renderWeekGrid();
    }

    // Event Wiring — Day tabs
    dayButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        switchDay(btn.dataset.day);
      });
    });

    // Slot selection, remove click, and Drag-and-Drop targets
    tiffinGrid.addEventListener("click", function (ev) {
      var removeTarget = ev.target.closest("[data-remove-slot]");
      if (removeTarget) {
        ev.stopPropagation();
        var rSlot = removeTarget.dataset.removeSlot;
        week[activeDay].slots[rSlot] = null;
        saveWeek(week);
        selectedSlot = rSlot;
        renderSlots();
        renderSummaryAndMeter();
        renderWeekGrid();
        showToast("Cleared " + SLOT_META[rSlot].label);
        return;
      }
      var slotBtn = ev.target.closest(".tiffin-slot");
      if (slotBtn) {
        selectedSlot = slotBtn.dataset.slot;
        renderSlots();
      }
    });

    tiffinGrid.addEventListener("keydown", function (ev) {
      if ((ev.key === "Enter" || ev.key === " ") && ev.target.matches("[data-remove-slot]")) {
        ev.preventDefault();
        ev.stopPropagation();
        var rSlot = ev.target.dataset.removeSlot;
        week[activeDay].slots[rSlot] = null;
        saveWeek(week);
        renderSlots();
        renderSummaryAndMeter();
        renderWeekGrid();
      }
    });

    tiffinGrid.querySelectorAll(".tiffin-slot").forEach(function (slotBtn) {
      slotBtn.addEventListener("dragover", function (ev) {
        ev.preventDefault();
        slotBtn.classList.add("is-drag-over");
      });
      slotBtn.addEventListener("dragleave", function () {
        slotBtn.classList.remove("is-drag-over");
      });
      slotBtn.addEventListener("drop", function (ev) {
        ev.preventDefault();
        slotBtn.classList.remove("is-drag-over");
        var itemId = ev.dataTransfer.getData("text/plain");
        if (itemId && ITEM_MAP[itemId]) {
          selectedSlot = slotBtn.dataset.slot;
          packItemIntoSlot(slotBtn.dataset.slot, itemId);
        }
      });
    });

    // Pantry Drag & Pack
    pantryList.addEventListener("dragstart", function (ev) {
      var card = ev.target.closest("[data-drag-item]");
      if (card && ev.dataTransfer) {
        ev.dataTransfer.setData("text/plain", card.dataset.dragItem);
        ev.dataTransfer.effectAllowed = "copy";
      }
    });

    pantryList.addEventListener("click", function (ev) {
      var btn = ev.target.closest("[data-pack-item]");
      if (!btn) return;
      var itemId = btn.dataset.packItem;
      var item = ITEM_MAP[itemId];
      if (!item) return;
      // Pack into user's active selected slot (or item's natural slot if user hasn't picked one)
      packItemIntoSlot(selectedSlot || item.slot, itemId);
    });

    // Sugar mode toggle
    sugarModeBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        sugarMode = btn.dataset.sugarMode;
        sugarModeBtns.forEach(function (b) {
          b.setAttribute("aria-pressed", String(b === btn));
        });
        renderSlots();
        renderSummaryAndMeter();
        renderPantry();
      });
    });

    // Filter tabs & search
    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeFilter = btn.dataset.filter;
        filterBtns.forEach(function (b) {
          b.setAttribute("aria-pressed", String(b === btn));
        });
        renderPantry();
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", function () {
        searchTerm = searchInput.value;
        renderPantry();
      });
    }

    // Water checkbox
    if (waterCheck) {
      waterCheck.addEventListener("change", function () {
        week[activeDay].water = waterCheck.checked;
        saveWeek(week);
      });
    }

    // Smart swap button
    if (applySwapBtn) {
      applySwapBtn.addEventListener("click", function () {
        if (!activeSwapSuggestion) return;
        packItemIntoSlot(activeSwapSuggestion.fromSlot, activeSwapSuggestion.toItem.id);
      });
    }

    // Preset loader
    if (presetSelect) {
      presetSelect.addEventListener("change", function () {
        var key = presetSelect.value;
        if (!key || !PRESETS[key]) return;
        week[activeDay] = {
          slots: Object.assign({}, PRESETS[key].slots),
          water: PRESETS[key].water,
        };
        saveWeek(week);
        renderSlots();
        renderSummaryAndMeter();
        renderWeekGrid();
        showToast("Loaded " + PRESETS[key].label);
        presetSelect.value = "";
      });
    }

    // Clear box
    if (clearBoxBtn) {
      clearBoxBtn.addEventListener("click", function () {
        week[activeDay] = {
          slots: { main: null, protein: null, veggie: null, treat: null },
          water: false,
        };
        saveWeek(week);
        renderSlots();
        renderSummaryAndMeter();
        renderWeekGrid();
        showToast("Cleared " + DAY_NAMES[activeDay]);
      });
    }

    // Print Fridge Card
    function handlePrint() {
      window.print();
    }
    if (printBoxBtn) printBoxBtn.addEventListener("click", handlePrint);
    if (printHeaderBtn) printHeaderBtn.addEventListener("click", handlePrint);

    // Fill sample week
    if (fillWeekBtn) {
      fillWeekBtn.addEventListener("click", function () {
        week.Mon = { slots: Object.assign({}, PRESETS["idli-chana"].slots), water: true };
        week.Tue = { slots: Object.assign({}, PRESETS["paneer-wrap"].slots), water: true };
        week.Wed = { slots: Object.assign({}, PRESETS["fruit-crunch"].slots), water: true };
        week.Thu = { slots: Object.assign({}, PRESETS["curd-rice"].slots), water: true };
        week.Fri = {
          slots: {
            main: "ragi-dosa",
            protein: "boiled-egg",
            veggie: "roasted-peanuts",
            treat: "date-laddoo",
          },
          water: true,
        };
        saveWeek(week);
        renderSlots();
        renderSummaryAndMeter();
        renderWeekGrid();
        showToast("Filled Monday to Friday sample tiffins");
      });
    }

    // Jump to day from weekly grid
    if (weekGrid) {
      weekGrid.addEventListener("click", function (ev) {
        var card = ev.target.closest("[data-jump-day]");
        if (!card) return;
        switchDay(card.dataset.jumpDay);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    // Initial render
    renderSlots();
    renderPantry();
    renderWeekGrid();
    window.setTimeout(renderSummaryAndMeter, 70);
  }

  /* ------------------------------------------------------------------------
     LABELS PAGE (labels.html)
     ------------------------------------------------------------------------ */
  function initLabelsPage() {
    var cmpBtns = document.querySelectorAll("[data-compare]");
    if (cmpBtns.length === 0) return;

    function renderComparison(key) {
      var pair = COMPARISONS[key] || COMPARISONS["juice-guava"];
      cmpBtns.forEach(function (b) {
        b.setAttribute("aria-pressed", String(b.dataset.compare === key));
      });

      ["left", "right"].forEach(function (side) {
        var item = pair[side];
        document.getElementById("cmp-" + side + "-name").textContent = item.name;
        document.getElementById("cmp-" + side + "-serving").textContent = item.serving;
        document.getElementById("cmp-" + side + "-note").textContent = item.note;
        var spoonsEl = document.getElementById("cmp-" + side + "-spoons");
        updateSugarMeter({
          grams: item.sugar,
          mode: "added",
          context: "compare",
          valueEl: document.getElementById("cmp-" + side + "-value"),
          fillEl: document.getElementById("cmp-" + side + "-fill"),
          pointerEl: document.getElementById("cmp-" + side + "-pointer"),
          statusEl: document.getElementById("cmp-" + side + "-status"),
          spoonTextEl: spoonsEl,
          spoonSuffix: " tsp",
        });
      });
    }

    cmpBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        renderComparison(btn.dataset.compare);
      });
    });

    // Teaspoon Calculator
    var gramsRange = document.getElementById("calc-grams");
    var servingsRange = document.getElementById("calc-servings");
    var gramsOut = document.getElementById("calc-grams-out");
    var servingsOut = document.getElementById("calc-servings-out");
    var calcVerdict = document.getElementById("calc-verdict");

    function updateCalculator() {
      var g = Number(gramsRange.value);
      var s = Number(servingsRange.value);
      var total = g * s;
      gramsOut.textContent = g + " g";
      servingsOut.textContent = s + (s === 1 ? " serving" : " servings");

      var level = getLevel(total, "added");
      updateSugarMeter({
        grams: total,
        mode: "added",
        level: level,
        valueEl: document.getElementById("calc-total-grams"),
        fillEl: document.getElementById("calc-fill"),
        pointerEl: document.getElementById("calc-pointer"),
        statusEl: document.getElementById("calc-status"),
        spoonTextEl: document.getElementById("calc-tsp"),
        spoonSuffix: " level teaspoons",
        spoonRowEl: document.getElementById("calc-spoon-row"),
      });

      if (total <= 8) {
        calcVerdict.textContent =
          "Light choice for a school snack. Check that it still adds real food value like fibre or protein.";
      } else if (total <= 18) {
        calcVerdict.textContent =
          "This uses roughly half to three-quarters of a child’s 25 g daily added-sugar reference in one item.";
      } else {
        calcVerdict.textContent =
          "One pack nearly meets or crosses the 25 g daily added-sugar guide. Best saved for rare occasions or swapped for fruit.";
      }
    }

    if (gramsRange && servingsRange) {
      gramsRange.addEventListener("input", updateCalculator);
      servingsRange.addEventListener("input", updateCalculator);
    }

    // Hidden Sugar Aliases Table
    var aliasBody = document.getElementById("alias-table-body");
    var aliasSearch = document.getElementById("alias-search");
    var aliasBtns = document.querySelectorAll("[data-alias-filter]");
    var aliasFilter = "all";

    function renderAliases() {
      var q = aliasSearch ? aliasSearch.value.trim().toLowerCase() : "";
      var rows = SUGAR_ALIASES.filter(function (row) {
        var okGroup = aliasFilter === "all" || row.group === aliasFilter;
        var okText =
          !q ||
          row.term.toLowerCase().indexOf(q) !== -1 ||
          row.found.toLowerCase().indexOf(q) !== -1 ||
          row.note.toLowerCase().indexOf(q) !== -1;
        return okGroup && okText;
      });
      if (rows.length === 0) {
        aliasBody.innerHTML =
          '<tr><td colspan="4" style="text-align:center; color:var(--muted);">No matching terms found.</td></tr>';
        return;
      }
      aliasBody.innerHTML = rows
        .map(function (r) {
          return (
            "<tr>" +
            "<td><strong>" +
            escapeHtml(r.term) +
            "</strong></td>" +
            "<td>" +
            escapeHtml(r.group) +
            "</td>" +
            "<td>" +
            escapeHtml(r.found) +
            "</td>" +
            "<td>" +
            escapeHtml(r.note) +
            "</td>" +
            "</tr>"
          );
        })
        .join("");
    }

    aliasBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        aliasFilter = btn.dataset.aliasFilter;
        aliasBtns.forEach(function (b) {
          b.setAttribute("aria-pressed", String(b === btn));
        });
        renderAliases();
      });
    });

    if (aliasSearch) {
      aliasSearch.addEventListener("input", renderAliases);
    }

    renderAliases();
    window.setTimeout(function () {
      renderComparison("juice-guava");
      if (gramsRange && servingsRange) updateCalculator();
    }, 80);
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", function () {
    initSharedChrome();
    var page = document.body.dataset.page;
    if (page === "home") initHomePage();
    if (page === "planner") initPlannerPage();
    if (page === "labels") initLabelsPage();
  });
})();
