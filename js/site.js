(function () {
  var STORAGE_KEY = "tvl-lang";
  var supported = { es: true, en: true };

  function paramLang() {
    try {
      var q = new URLSearchParams(window.location.search).get("lang");
      if (q && supported[q]) return q;
    } catch (e) {}
    return null;
  }

  function currentLang() {
    return document.documentElement.getAttribute("lang") === "en" ? "en" : "es";
  }

  function setLang(lang, persist) {
    if (!supported[lang]) return;
    document.documentElement.setAttribute("lang", lang);
    document.body.classList.remove("lang-es", "lang-en");
    document.body.classList.add("lang-" + lang);
    document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
      var on = btn.getAttribute("data-lang-btn") === lang;
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
    if (persist) {
      try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
    }
    applyPricing();
  }

  function initLang() {
    var fromQuery = paramLang();
    var saved = null;
    try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) {}
    var def = document.documentElement.getAttribute("data-default-lang");
    var lang = fromQuery || (supported[saved] ? saved : (supported[def] ? def : "es"));
    setLang(lang, !fromQuery && !def);
  }

  function money(amount) {
    return "$" + Number(amount).toLocaleString("en-US", {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    });
  }

  function applyPricing() {
    var cfg = window.TVL_PRICING || {};
    var lang = currentLang();
    var basic = cfg.basic || {};
    var pro = cfg.pro || {};

    document.querySelectorAll("[data-price='basic']").forEach(function (el) {
      if (typeof basic.amount === "number") {
        el.textContent = money(basic.amount);
      }
    });

    document.querySelectorAll("[data-price-period='basic']").forEach(function (el) {
      el.textContent = lang === "en" ? "/month" : "/mes";
    });

    document.querySelectorAll("[data-price='pro']").forEach(function (el) {
      if (typeof pro.amount === "number") {
        el.textContent = money(pro.amount);
        el.classList.remove("is-contact");
      } else {
        el.textContent = lang === "en" ? "Contact us" : "Contáctanos";
        el.classList.add("is-contact");
      }
    });

    document.querySelectorAll("[data-price-period='pro']").forEach(function (el) {
      if (typeof pro.amount === "number") {
        el.textContent = lang === "en" ? "/month" : "/mes";
        el.hidden = false;
      } else {
        el.textContent = "";
        el.hidden = true;
      }
    });

    document.querySelectorAll("[data-pro-cta]").forEach(function (el) {
      var href = pro.contactHref || "contacto.html";
      if (el.tagName === "A") el.setAttribute("href", href);
    });

    document.querySelectorAll("[data-descriptor]").forEach(function (el) {
      if (cfg.statementDescriptor) el.textContent = cfg.statementDescriptor;
    });
  }

  function initNav() {
    var toggle = document.querySelector("[data-nav-toggle]");
    var panel = document.querySelector("[data-nav-panel]");
    if (!toggle || !panel) return;
    toggle.addEventListener("click", function () {
      var open = !document.body.classList.contains("nav-open");
      document.body.classList.toggle("nav-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    panel.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        document.body.classList.remove("nav-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  document.addEventListener("click", function (ev) {
    var btn = ev.target.closest("[data-lang-btn]");
    if (btn) {
      ev.preventDefault();
      setLang(btn.getAttribute("data-lang-btn"), true);
    }
  });

  initLang();
  initNav();
  applyPricing();
})();
