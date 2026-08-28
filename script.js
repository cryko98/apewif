/* =========================================================
   Ape Wif Hat ($APEWIF)
   ---------------------------------------------------------
   >>> EDIT ONLY THIS BLOCK when the real links are ready. <<<
   Everything on the page (hero, footer, all buttons) updates
   automatically from these three values.
   ========================================================= */
// Marks the document as JS-capable — the reveal-on-scroll styles only hide
// content once this class is present, so the page is never blank without JS.
document.documentElement.classList.add("js");

const CONFIG = {
  // Solana contract address (mint). Replace the x-es after launch.
  contract: "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",

  // Telegram invite link, e.g. "https://t.me/apewifhat"
  telegram: "",

  // pump.fun coin page. Leave empty to auto-build it from `contract`.
  pumpfun: ""
};

/* ---------------------------------------------------------
   Apply config to the DOM
   --------------------------------------------------------- */
(function applyConfig() {
  const caText = document.getElementById("caText");
  const caFooter = document.getElementById("caFooter");
  if (caText) caText.textContent = CONFIG.contract;
  if (caFooter) caFooter.textContent = CONFIG.contract;

  const pumpUrl = CONFIG.pumpfun || "https://pump.fun/coin/" + CONFIG.contract;
  document.querySelectorAll("[data-pump]").forEach(function (el) {
    el.href = pumpUrl;
  });

  document.querySelectorAll("[data-tg]").forEach(function (el) {
    if (CONFIG.telegram) {
      el.href = CONFIG.telegram;
      el.removeAttribute("data-soon");
    } else {
      // No link yet — keep the button harmless instead of jumping to the top.
      el.href = "#";
      el.setAttribute("data-soon", "");
      el.removeAttribute("target");
      el.addEventListener("click", function (e) {
        e.preventDefault();
        showToast("Telegram is opening soon 🧢");
      });
    }
  });
})();

/* ---------------------------------------------------------
   Toast
   --------------------------------------------------------- */
const toastEl = document.getElementById("toast");
let toastTimer;

function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add("is-show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () {
    toastEl.classList.remove("is-show");
  }, 2400);
}

/* ---------------------------------------------------------
   Copy contract address
   --------------------------------------------------------- */
const copyBtn = document.getElementById("copyBtn");

function legacyCopy(value) {
  const tmp = document.createElement("textarea");
  tmp.value = value;
  tmp.setAttribute("readonly", "");
  tmp.style.position = "fixed";
  tmp.style.top = "-1000px";
  tmp.style.opacity = "0";
  document.body.appendChild(tmp);
  tmp.select();
  tmp.setSelectionRange(0, value.length);
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch (err) {
    ok = false;
  }
  document.body.removeChild(tmp);
  return ok;
}

if (copyBtn) {
  copyBtn.addEventListener("click", async function () {
    const value = CONFIG.contract;
    let ok = false;

    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(value);
        ok = true;
      } catch (err) {
        ok = false; // fall through to the legacy path below
      }
    }
    if (!ok) ok = legacyCopy(value);

    if (!ok) {
      showToast("Copy failed — select the address manually");
      return;
    }

    const label = copyBtn.querySelector("span");
    const original = label ? label.textContent : "";
    if (label) label.textContent = "Copied";
    copyBtn.classList.add("is-done");
    showToast("Contract address copied 🧢");

    setTimeout(function () {
      if (label) label.textContent = original;
      copyBtn.classList.remove("is-done");
    }, 1900);
  });
}

/* ---------------------------------------------------------
   Sticky nav + mobile menu
   --------------------------------------------------------- */
const nav = document.getElementById("nav");
const burger = document.getElementById("burger");
const navLinks = document.getElementById("navLinks");

function onScroll() {
  if (nav) nav.classList.toggle("is-stuck", window.scrollY > 12);
}
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

function closeMenu() {
  if (!burger || !navLinks) return;
  burger.setAttribute("aria-expanded", "false");
  navLinks.classList.remove("is-open");
  nav.classList.remove("is-open");
}

if (burger && navLinks) {
  burger.addEventListener("click", function () {
    const open = burger.getAttribute("aria-expanded") === "true";
    burger.setAttribute("aria-expanded", String(!open));
    navLinks.classList.toggle("is-open", !open);
    nav.classList.toggle("is-open", !open);
  });

  navLinks.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeMenu();
  });
}

/* ---------------------------------------------------------
   Scroll reveal
   --------------------------------------------------------- */
const revealEls = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry, i) {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const siblings = Array.prototype.slice.call(el.parentElement.children);
        const index = Math.min(siblings.indexOf(el), 5);
        el.style.transitionDelay = index * 80 + "ms";
        el.classList.add("is-in");
        io.unobserve(el);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
  );

  revealEls.forEach(function (el) {
    io.observe(el);
  });

  // Safety net: if the observer never reports (tab opened in the background,
  // odd browser), show everything anyway rather than leaving blank sections.
  setTimeout(function () {
    revealEls.forEach(function (el) {
      el.classList.add("is-in");
    });
  }, 3000);
} else {
  revealEls.forEach(function (el) {
    el.classList.add("is-in");
  });
}

/* ---------------------------------------------------------
   FAQ — only one answer open at a time
   --------------------------------------------------------- */
const faqItems = document.querySelectorAll(".faq__item");
faqItems.forEach(function (item) {
  const summary = item.querySelector("summary");
  if (!summary) return;
  // Close the others on click, before the browser toggles this one. The
  // "toggle" event fires asynchronously, so handling it there lets a stale
  // event from the previously open item close the one just opened.
  summary.addEventListener("click", function () {
    if (item.open) return;
    faqItems.forEach(function (other) {
      if (other !== item) other.open = false;
    });
  });
});
