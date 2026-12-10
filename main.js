(() => {
  "use strict";

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isDev = location.protocol === "file:" || /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname) || new URLSearchParams(location.search).has("dev");

  const links = typeof LINKS === "object" && LINKS ? LINKS : {};
  const products = typeof PRODUCTS !== "undefined" && Array.isArray(PRODUCTS) ? PRODUCTS : [];
  const faq = typeof FAQ !== "undefined" && Array.isArray(FAQ) ? FAQ : [];

  /* ---------- Links ---------- */
  const isConfigured = (url) => typeof url === "string" && /^https:\/\/[^\s]+$/i.test(url.trim()) && !/INSERIR/i.test(url);
  const pending = new Set();

  const svgIcon = (id, cls = "icon") => {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("class", cls);
    svg.setAttribute("aria-hidden", "true");
    const use = document.createElementNS(ns, "use");
    use.setAttribute("href", "#" + id);
    svg.appendChild(use);
    return svg;
  };

  const el = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  };

  /* Textos "[PREENCHER ...]" ficam destacados para facilitar a revisão. */
  const appendWithTodos = (parent, text) => {
    String(text).split(/(\[PREENCHER[^\]]*\])/g).forEach((part) => {
      if (!part) return;
      if (part.startsWith("[PREENCHER")) parent.appendChild(el("mark", "todo", part));
      else parent.appendChild(document.createTextNode(part));
    });
  };

  /* ---------- Produtos ---------- */
  const renderProducts = () => {
    const list = $("#products-list");
    if (!list) return;
    products.forEach((p, i) => {
      const card = el("article", "card product reveal" + (p.featured ? " is-featured" : ""));
      card.style.setProperty("--d", i * 0.08 + "s");
      card.setAttribute("aria-labelledby", "prod-" + p.id);

      const top = el("div", "product-top");
      top.append(el("span", "product-type", p.type), el("span", "product-index", String(i + 1).padStart(2, "0")));

      const title = el("h3", null, p.name);
      title.id = "prod-" + p.id;

      if (p.image) {
        const art = el("div", "product-art");
        const img = el("img");
        img.src = p.image;
        img.alt = "";
        img.loading = "lazy";
        img.decoding = "async";
        art.appendChild(img);
        card.appendChild(art);
      }

      card.append(top, title, el("p", "product-desc", p.description));

      if (Array.isArray(p.features) && p.features.length) {
        const ul = el("ul", "product-features");
        ul.setAttribute("role", "list");
        p.features.forEach((f) => {
          const li = el("li");
          li.append(svgIcon("i-check"), document.createTextNode(f));
          ul.appendChild(li);
        });
        card.appendChild(ul);
      }

      const buy = el("div", "product-buy");
      const priceRow = el("div", "price-row");
      if (p.price) {
        const [int, dec] = String(p.price).split(",");
        const price = el("p", "price");
        price.setAttribute("aria-label", "Preço: R$ " + p.price);
        price.append(el("span", "price-cur", "R$"), el("span", "price-int", int), el("span", "price-dec", dec ? "," + dec : ""));
        priceRow.appendChild(price);
        if (p.billing) priceRow.appendChild(el("span", "price-note", p.billing));
      } else {
        priceRow.appendChild(el("span", "price-label", p.priceLabel || "Consulte o valor no checkout"));
      }

      const btn = el("a", "btn btn-primary btn-lg");
      btn.dataset.link = p.linkKey;
      btn.dataset.checkout = "";
      btn.href = "#";
      btn.append(document.createTextNode(p.cta), svgIcon("i-arrow"));

      const safe = el("p", "product-safe");
      safe.append(svgIcon("i-shield"), document.createTextNode("Você será direcionado ao checkout externo"));

      buy.append(priceRow, btn, safe);
      card.appendChild(buy);
      list.appendChild(card);
    });
  };

  /* ---------- FAQ ---------- */
  const renderFaq = () => {
    const list = $("#faq-list");
    if (!list) return;
    faq.forEach((item, i) => {
      const wrap = el("div", "faq-item reveal");
      wrap.style.setProperty("--d", i * 0.05 + "s");
      const h = el("h3");
      const btn = el("button", "faq-q");
      btn.type = "button";
      btn.id = "faq-q-" + i;
      btn.setAttribute("aria-expanded", "false");
      btn.setAttribute("aria-controls", "faq-a-" + i);
      btn.append(el("span", null, item.q), el("span", "faq-icon"));
      btn.lastChild.setAttribute("aria-hidden", "true");
      h.appendChild(btn);

      const panel = el("div", "faq-a");
      panel.id = "faq-a-" + i;
      panel.setAttribute("role", "region");
      panel.setAttribute("aria-labelledby", btn.id);
      panel.setAttribute("aria-hidden", "true");
      const inner = el("div");
      const p = el("p");
      appendWithTodos(p, item.a);
      inner.appendChild(p);
      panel.appendChild(inner);

      btn.addEventListener("click", () => {
        const open = btn.getAttribute("aria-expanded") === "true";
        btn.setAttribute("aria-expanded", String(!open));
        panel.setAttribute("aria-hidden", String(open));
        wrap.classList.toggle("is-open", !open);
      });

      wrap.append(h, panel);
      list.appendChild(wrap);
    });
  };

  /* ---------- Aplicação dos links de LINKS ---------- */
  const toast = $("#toast");
  let toastTimer;
  const showToast = (msg) => {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 3200);
  };

  const wireLinks = () => {
    $$("[data-link]").forEach((a) => {
      const key = a.dataset.link;
      const url = links[key];
      if (isConfigured(url)) {
        a.href = url.trim();
        if (a.hasAttribute("data-external")) {
          a.target = "_blank";
          a.rel = "noopener noreferrer";
        } else {
          a.rel = "noopener";
        }
        return;
      }
      pending.add(key);
      a.href = "#";
      a.dataset.pending = key;
      a.setAttribute("aria-describedby", "toast");
      a.addEventListener("click", (e) => {
        e.preventDefault();
        showToast(a.dataset.checkout !== undefined ? "Link de compra em configuração. Volte em breve." : "Link em configuração. Volte em breve.");
        if (isDev) console.warn(`[Xtrada+] LINKS.${key} não configurado em config.js`);
      });
    });

    if (pending.size) {
      console.warn("[Xtrada+] Links pendentes em config.js:", Array.from(pending).join(", "));
      if (isDev) {
        const badge = el("button", "dev-badge", `⚠ ${pending.size} link(s) pendente(s) em config.js: ${Array.from(pending).join(", ")}  ✕`);
        badge.type = "button";
        badge.setAttribute("style", "position:fixed;left:12px;bottom:calc(84px + env(safe-area-inset-bottom));z-index:70;max-width:300px;padding:10px 12px;border-radius:10px;background:#1b1608;color:#ffcb5c;border:1px dashed rgba(255,203,92,.5);font:500 12px/1.4 ui-monospace,Menlo,monospace;text-align:left;cursor:pointer;");
        badge.title = "Aviso de desenvolvimento (só aparece localmente ou com ?dev na URL). Clique para fechar.";
        badge.addEventListener("click", () => badge.remove());
        document.body.appendChild(badge);
      }
    }
  };

  /* ---------- Header / menu ---------- */
  const header = $(".site-header");
  const toggle = $(".menu-toggle");
  const nav = $("#menu");

  const setMenu = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    nav.classList.toggle("is-open", open);
    header.classList.toggle("menu-open", open);
  };
  toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
  $$("a", nav).forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setMenu(false);
      toggle.focus();
    }
  });
  window.matchMedia("(min-width: 900px)").addEventListener("change", (e) => e.matches && setMenu(false));

  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Seção ativa no menu ---------- */
  const navLinks = $$('.nav ul a[href^="#"]');
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === "#" + entry.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  navLinks.forEach((a) => {
    const s = $(a.getAttribute("href"));
    if (s) sectionObserver.observe(s);
  });

  /* ---------- CTA fixo no celular ---------- */
  const sticky = $("#sticky-cta");
  const stickyPrice = $("#sticky-price");
  if (sticky && products.length) {
    stickyPrice.textContent = "Cursos e automações para explorar";

    const blockers = new Map();
    const hero = $(".hero");
    const update = () => {
      const show = !hero.dataset.visible && ![...blockers.values()].some(Boolean);
      sticky.classList.toggle("is-visible", show);
      sticky.setAttribute("aria-hidden", String(!show));
      sticky.querySelector("a").tabIndex = show ? 0 : -1;
    };
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting) hero.dataset.visible = "1"; else delete hero.dataset.visible;
      update();
    }, { threshold: 0.15 }).observe(hero);
    const blockObs = new IntersectionObserver((entries) => {
      entries.forEach((e) => blockers.set(e.target, e.isIntersecting));
      update();
    });
    ["#cursos", ".section-cta", ".site-footer"].forEach((s) => $(s) && blockObs.observe($(s)));
  }

  /* ---------- Animações ao rolar ---------- */
  const initReveal = () => {
    const items = $$(".reveal");
    if (reduceMotion || !("IntersectionObserver" in window)) {
      items.forEach((i) => i.classList.add("is-in"));
      return;
    }
    $$(".pillars, .features, .audience").forEach((group) => {
      $$(".reveal", group).forEach((child, i) => child.style.setProperty("--d", i * 0.08 + "s"));
    });
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-in");
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    items.forEach((i) => obs.observe(i));
  };

  /* ---------- Brilho que segue o cursor nos cards ---------- */
  if (window.matchMedia("(hover: hover)").matches) {
    document.addEventListener("pointermove", (e) => {
      const card = e.target.closest && e.target.closest(".card");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", e.clientX - r.left + "px");
      card.style.setProperty("--my", e.clientY - r.top + "px");
    }, { passive: true });
  }

  /* ---------- Digitação da ilustração do hero ---------- */
  const typeHero = () => {
    const t = $(".typing");
    if (!t) return;
    const full = t.textContent;
    if (reduceMotion) return t.classList.add("done");
    t.textContent = "";
    let i = 0;
    setTimeout(function step() {
      t.textContent = full.slice(0, ++i);
      if (i < full.length) setTimeout(step, 38);
      else t.classList.add("done");
    }, 700);
  };

  /* ---------- Init ---------- */
  renderProducts();
  renderFaq();
  wireLinks();
  initReveal();
  typeHero();
  const year = $("#year");
  if (year) year.textContent = new Date().getFullYear();
})();
