/* =========================================================
   RR Delivery Pizzaria — interações
   ========================================================= */
(function () {
  const RR = window.RR, cfg = RR.config;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;
  const norm = s => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  const ingName = k => (RR.ingredientes[k] ? RR.ingredientes[k].nome : k);
  const listText = arr => arr.length > 1 ? arr.slice(0, -1).join(", ") + " e " + arr[arr.length - 1] : arr.join("");
  const ingText = (s, hl) => listText(s.ing.map(k => {
    const n = ingName(k).toLowerCase();
    return hl && hl.has(k) ? `<mark>${n}</mark>` : n;
  }));

  /* ---------- WhatsApp ---------- */
  const waLink = msg => `https://wa.me/${cfg.whatsapp}?text=${encodeURIComponent(msg)}`;
  $$(".js-wa").forEach(a => {
    a.href = waLink("Olá, RR Pizzaria! 🍕 Gostaria de fazer um pedido.");
    a.target = "_blank"; a.rel = "noopener";
  });

  /* ---------- infos de contato ---------- */
  const addr = $("#addrLink");
  addr.textContent = cfg.endereco;
  addr.href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("RR Delivery Pizzaria, " + cfg.endereco);
  const phone = $("#phoneLink");
  phone.textContent = cfg.telefoneExibicao; phone.href = cfg.telefoneLink;
  $("#mapFrame").src = "https://maps.google.com/maps?q=" + encodeURIComponent(cfg.endereco) + "&z=16&output=embed";
  $("#year").textContent = new Date().getFullYear();

  /* ---------- aberto / fechado ---------- */
  (function status() {
    const el = $("#status"), now = new Date();
    const closedDay = cfg.diasFechados.includes(now.getDay());
    let open = !closedDay, txt = closedDay ? "Fechado hoje" : "Hoje tem pizza!";
    if (!closedDay && cfg.horario) {
      const toMin = t => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
      const n = now.getHours() * 60 + now.getMinutes();
      const ab = toMin(cfg.horario.abre), fe = toMin(cfg.horario.fecha);
      open = fe > ab ? n >= ab && n < fe : n >= ab || n < fe;
      txt = open ? "Aberto agora" : (n < ab ? "Abre às " + cfg.horario.abre : "Fechado agora");
    }
    el.classList.toggle("is-closed", !open);
    $("b", el).textContent = txt;
    el.title = "Segunda e terça fechado, exceto feriados e vésperas";
  })();

  /* ---------- intro ---------- */
  const intro = $("#intro");
  const t0 = performance.now();
  const endIntro = () => {
    const wait = Math.max(0, (reduced ? 0 : 700) - (performance.now() - t0));
    setTimeout(() => { intro.classList.add("is-done"); document.body.classList.add("is-ready"); }, wait);
  };
  if (document.readyState === "complete") endIntro(); else window.addEventListener("load", endIntro);
  setTimeout(endIntro, 2200);

  /* ---------- toast ---------- */
  let toastT;
  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg; t.classList.add("is-on");
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("is-on"), 2400);
  }

  /* ---------- navegação ---------- */
  const nav = $("#nav");
  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 30);
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  const navLinks = $$(".nav__links a");
  const secObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) navLinks.forEach(a => a.classList.toggle("is-active", a.getAttribute("href") === "#" + e.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  ["monte", "cardapio", "sorteio", "forno", "contato"].forEach(id => secObs.observe(document.getElementById(id)));

  /* ---------- revelar ao rolar ---------- */
  const revObs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("is-in"); revObs.unobserve(e.target); } });
  }, { threshold: 0.12 });
  $$(".reveal").forEach(el => revObs.observe(el));

  /* ---------- botões magnéticos ---------- */
  if (finePointer && !reduced) {
    $$(".magnetic").forEach(b => {
      b.addEventListener("pointermove", e => {
        const r = b.getBoundingClientRect();
        b.style.setProperty("--x", ((e.clientX - r.left - r.width / 2) * 0.25).toFixed(1) + "px");
        b.style.setProperty("--y", ((e.clientY - r.top - r.height / 2) * 0.35).toFixed(1) + "px");
      });
      b.addEventListener("pointerleave", () => { b.style.setProperty("--x", "0px"); b.style.setProperty("--y", "0px"); });
    });
  }

  /* =========================================================
     Brasas subindo (forno à lenha)
     ========================================================= */
  (function embers() {
    const c = $("#embers"), ctx = c.getContext("2d");
    let w, h, dpr, parts = [], running = true;
    function size() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = c.clientWidth; h = c.clientHeight;
      c.width = w * dpr; c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    const spawn = (y) => ({
      x: w * (0.35 + Math.random() * 0.75), y: y == null ? h + 10 : y,
      r: 0.6 + Math.random() * 2.2, vy: 0.3 + Math.random() * 1.1,
      vx: (Math.random() - 0.5) * 0.4, life: 0, max: 300 + Math.random() * 400,
      ph: Math.random() * 6.28
    });
    size();
    const N = reduced ? 0 : (w < 700 ? 40 : 80);
    for (let i = 0; i < N; i++) parts.push(spawn(Math.random() * h));
    window.addEventListener("resize", size);
    new IntersectionObserver(([e]) => { running = e.isIntersecting; if (running) loop(); }).observe(c);
    function loop() {
      if (!running || !N) return;
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      parts.forEach((p, i) => {
        p.life++; p.y -= p.vy; p.ph += 0.03;
        p.x += p.vx + Math.sin(p.ph) * 0.35;
        const k = 1 - p.life / p.max;
        if (k <= 0 || p.y < -10) { parts[i] = spawn(); return; }
        const a = Math.min(1, p.life / 40) * k;
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4);
        g.addColorStop(0, `rgba(255,220,140,${a})`);
        g.addColorStop(0.3, `rgba(255,130,40,${a * 0.6})`);
        g.addColorStop(1, "rgba(255,60,20,0)");
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 4, 0, 6.29); ctx.fill();
      });
      requestAnimationFrame(loop);
    }
    loop();
  })();

  /* =========================================================
     Pizza do topo (gira, solta fatia, troca de sabor)
     ========================================================= */
  const heroFlavors = ["portuguesa", "rr-vip", "pepperoni", "marguerita-top", "frango-catupiry", "calabresa", "brigadeiro"];
  let heroIdx = 0;
  const heroSvg = $("#heroSvg"), heroG = $("#heroPizza"), heroName = $("#heroName");
  function heroRender(animate) {
    const s = RR.byId(heroFlavors[heroIdx]);
    RR.Pizza.render(heroG, { a: s, animate });
    heroName.textContent = s.nome;
  }
  heroRender(!reduced);
  heroSvg.addEventListener("click", () => {
    heroIdx = (heroIdx + 1) % heroFlavors.length;
    heroSvg.classList.remove("is-lifted");
    heroRender(true);
  });
  if (finePointer) {
    heroSvg.addEventListener("pointerenter", () => heroSvg.classList.add("is-lifted"));
    heroSvg.addEventListener("pointerleave", () => heroSvg.classList.remove("is-lifted"));
  }
  if (!reduced) {
    setInterval(() => {
      if (heroSvg.matches(":hover")) return;
      heroSvg.classList.add("is-lifted");
      setTimeout(() => heroSvg.classList.remove("is-lifted"), 1900);
    }, 6500);
  }

  /* ingredientes flutuando em volta */
  (function floaters() {
    const box = $("#floaters");
    const items = [
      ["tomate", 8, 12, 74, 1.2], ["manjericao", 80, 6, 58, 0.8], ["azeitona", 90, 46, 44, 1.5],
      ["calabresa", 4, 62, 60, 1], ["champignon", 84, 80, 56, 1.3], ["pimenta", 18, 88, 40, 0.6],
      ["milho", 62, 0, 36, 1.8], ["bacon", 90, 22, 56, 0.9], ["cebola", 0, 36, 46, 1.4]
    ];
    items.forEach(([k, x, y, s, depth], i) => {
      const el = document.createElement("div");
      el.className = "floater";
      el.style.cssText = `left:${x}%;top:${y}%;--s:${s}px;--d:${5 + i % 4}s;--dl:${-i * 0.7}s`;
      el.dataset.depth = depth;
      el.innerHTML = `<div>${RR.Pizza.icon(k, "hero")}</div>`;
      box.appendChild(el);
    });
    if (reduced) return;
    const fl = $$(".floater", box);
    let mx = 0, my = 0, sy = 0, raf;
    const apply = () => {
      raf = null;
      fl.forEach(el => {
        const d = +el.dataset.depth;
        el.style.setProperty("--px", (mx * d * 22).toFixed(1) + "px");
        el.style.setProperty("--py", (my * d * 22 - sy * d * 0.12).toFixed(1) + "px");
      });
    };
    const req = () => { if (!raf) raf = requestAnimationFrame(apply); };
    window.addEventListener("pointermove", e => {
      mx = e.clientX / window.innerWidth - 0.5; my = e.clientY / window.innerHeight - 0.5; req();
    }, { passive: true });
    window.addEventListener("scroll", () => { sy = Math.min(window.scrollY, 900); req(); }, { passive: true });
  })();

  /* =========================================================
     Monte sua pizza
     ========================================================= */
  const st = { a: RR.byId("calabresa"), b: null, half: false, slot: "a", size: "grande" };
  const builderSvg = $("#builderSvg");

  function currentPrice() {
    const pa = RR.preco(st.a, st.size);
    return st.half && st.b ? Math.max(pa, RR.preco(st.b, st.size)) : pa;
  }

  function renderBuilder(animate) {
    const b = st.half ? st.b : null;
    RR.Pizza.render(builderSvg, { a: st.a, b, animate: animate && !reduced });

    // título e descrição
    const name = $("#pickName");
    name.textContent = b ? `${st.a.nome} + ${b.nome}` : (st.half ? `${st.a.nome} + …` : st.a.nome);
    name.classList.remove("swap"); void name.offsetWidth; name.classList.add("swap");
    $("#pickTier").textContent = b ? "Meio a meio" : RR.tiers[st.a.tier].nome;
    $("#pickDesc").innerHTML = b
      ? `<b>½ ${st.a.nome}:</b> ${ingText(st.a)}.<br><b>½ ${b.nome}:</b> ${ingText(b)}.`
      : (st.half ? "Agora escolha o sabor da 2ª metade na lista abaixo." : ingText(st.a).replace(/^./, c => c.toUpperCase()) + ".");

    // preço
    $("#pickPrice").textContent = RR.brl(currentPrice());
    $("#priceNote").textContent = b ? "meio a meio: vale o sabor de maior valor · borda grátis 🎁" : "+ borda grátis 🎁";

    // meio a meio
    $("#slotA").textContent = st.a.nome;
    $("#slotB").textContent = st.b ? st.b.nome : "escolha ↓";
    $("#halfTags").hidden = !b;
    if (b) { $("#halfTagA").textContent = "½ " + st.a.nome; $("#halfTagB").textContent = "½ " + b.nome; }

    // chips de ingredientes
    const keys = [];
    [st.a, b].filter(Boolean).forEach(s => s.ing.forEach(k => { if (!keys.includes(k)) keys.push(k); }));
    $("#ingList").innerHTML = keys.map((k, i) => {
      const ic = k === "mussarela" ? `<span class="ing-emoji">🧀</span>` : RR.Pizza.icon(k);
      return `<li data-k="${k}" style="animation-delay:${(animate ? 0.6 + i * 0.12 : 0).toFixed(2)}s">${ic}${ingName(k)}</li>`;
    }).join("");

    renderPickList();
  }

  // destaque do ingrediente na pizza ao passar o mouse/tocar no chip
  const ingList = $("#ingList");
  const focusIng = k => {
    builderSvg.classList.toggle("is-focus", !!k && k !== "mussarela");
    $$("[data-ing]", builderSvg).forEach(g => g.classList.toggle("is-hl", g.dataset.ing === k));
    $$("li", ingList).forEach(li => li.classList.toggle("is-hl", li.dataset.k === k));
  };
  ingList.addEventListener("pointerover", e => { const li = e.target.closest("li"); if (li) focusIng(li.dataset.k); });
  ingList.addEventListener("pointerleave", () => focusIng(null));
  ingList.addEventListener("click", e => {
    const li = e.target.closest("li"); if (!li) return;
    const on = li.classList.contains("is-hl"); focusIng(on ? null : li.dataset.k);
  });

  // lista de sabores
  const pickList = $("#pickList"), pickSearch = $("#pickSearch");
  function renderPickList() {
    const q = norm(pickSearch.value.trim());
    const active = st.slot === "b" && st.half ? st.b : st.a;
    let html = "", lastTier = null;
    RR.sabores.forEach(s => {
      if (q && !norm(s.nome + " " + s.ing.map(ingName).join(" ")).includes(q)) return;
      if (s.tier !== lastTier) {
        const t = RR.tiers[s.tier];
        html += `<li class="pl-group">${t.nome} · ${RR.brl(t.grande)}</li>`;
        lastTier = s.tier;
      }
      html += `<li><button type="button" data-id="${s.id}" class="${active && active.id === s.id ? "is-on" : ""}" role="option" aria-selected="${active && active.id === s.id}">
        <span><span class="pl-name">${s.nome}</span><span class="pl-ing">${ingText(s)}</span></span>
        <span class="pl-price">${RR.brl(RR.preco(s, st.size))}</span></button></li>`;
    });
    pickList.innerHTML = html || `<li class="pl-group">Nenhum sabor encontrado 😕</li>`;
  }
  pickSearch.addEventListener("input", renderPickList);
  pickList.addEventListener("click", e => {
    const btn = e.target.closest("button[data-id]"); if (!btn) return;
    choose(RR.byId(btn.dataset.id));
  });

  function choose(s) {
    if (st.half && st.slot === "b") {
      st.b = s;
    } else {
      st.a = s;
      if (st.half && !st.b) setSlot("b");
    }
    renderBuilder(true);
  }

  function setSlot(slot) {
    st.slot = slot;
    $$(".slot").forEach(b => b.classList.toggle("is-on", b.dataset.slot === slot));
    renderPickList();
  }
  $$(".slot").forEach(b => b.addEventListener("click", () => setSlot(b.dataset.slot)));

  $("#halfToggle").addEventListener("change", e => {
    st.half = e.target.checked;
    $("#slots").hidden = !st.half;
    setSlot(st.half ? (st.b ? "a" : "b") : "a");
    renderBuilder(true);
  });

  // tamanho
  const segPill = $(".seg__pill");
  function setSize(size) {
    st.size = size;
    $$(".seg__btn").forEach(b => {
      const on = b.dataset.size === size;
      b.classList.toggle("is-on", on); b.setAttribute("aria-checked", on);
      if (on) { segPill.style.width = b.offsetWidth + "px"; segPill.style.transform = `translateX(${b.offsetLeft - 4}px)`; }
    });
    builderSvg.style.transition = "transform .5s cubic-bezier(.34,1.56,.64,1)";
    builderSvg.style.transform = size === "big" ? "scale(1)" : "scale(.9)";
    $("#pickPrice").textContent = RR.brl(currentPrice());
    renderPickList();
  }
  $$(".seg__btn").forEach(b => b.addEventListener("click", () => setSize(b.dataset.size)));
  window.addEventListener("resize", () => setSize(st.size));

  // carregar um sabor no montador (do cardápio / roleta)
  function loadInBuilder(s) {
    if (st.half) { $("#halfToggle").checked = false; st.half = false; st.b = null; $("#slots").hidden = true; st.slot = "a"; }
    st.a = s;
    const sec = $("#monte");
    sec.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    setTimeout(() => renderBuilder(true), reduced ? 0 : 450);
  }

  $("#addBtn").addEventListener("click", e => {
    if (st.half && !st.b) { toast("Escolha o sabor da 2ª metade 😉"); setSlot("b"); return; }
    addToCart(st.a, st.half ? st.b : null, st.size, builderSvg);
  });

  /* =========================================================
     Cardápio
     ========================================================= */
  const cardsEl = $("#cards");
  const filterDefs = [
    { id: "all", nome: "Todas", test: () => true },
    { id: "promo", nome: "🔥 Grande R$ 61", test: s => s.tier === "t61" },
    { id: "veg", nome: "🌱 Sem carne", test: s => s.veg },
    { id: "doce", nome: "🍫 Doces", test: s => s.doce },
    ...Object.entries(RR.tiers).filter(([k]) => k !== "doce" && k !== "t61").map(([k, t]) => ({
      id: k, nome: `${t.nome} · ${t.grande}`, test: s => s.tier === k
    }))
  ];
  let curFilter = "all";
  const cravingSet = new Set();

  $("#filters").innerHTML = filterDefs.map(f => `<button class="chip ${f.id === "all" ? "is-on" : ""}" data-f="${f.id}" role="tab">${f.nome}</button>`).join("");
  $("#filters").addEventListener("click", e => {
    const b = e.target.closest("[data-f]"); if (!b) return;
    curFilter = b.dataset.f;
    $$("#filters .chip").forEach(c => c.classList.toggle("is-on", c === b));
    applyFilters();
  });

  // ingredientes mais usados para "bateu vontade de..."
  const freq = {};
  RR.sabores.forEach(s => s.ing.forEach(k => { if (!["mussarela", "oregano", "azeitona"].includes(k)) freq[k] = (freq[k] || 0) + 1; }));
  const craveKeys = Object.keys(freq).filter(k => RR.Pizza.has(k)).sort((x, y) => freq[y] - freq[x]);
  const craveEl = $("#cravings");
  let showAllCrave = false;
  function renderCravings() {
    const list = showAllCrave ? craveKeys : craveKeys.slice(0, 12);
    craveEl.innerHTML = list.map(k => `<button class="chip crave ${cravingSet.has(k) ? "is-on" : ""}" data-k="${k}" aria-pressed="${cravingSet.has(k)}">${RR.Pizza.icon(k)}${ingName(k)}</button>`).join("") +
      `<button class="chip" data-more>${showAllCrave ? "menos" : "+ ingredientes"}</button>` +
      (cravingSet.size ? `<button class="chip" data-clear>limpar ✕</button>` : "");
  }
  renderCravings();
  craveEl.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.hasAttribute("data-more")) showAllCrave = !showAllCrave;
    else if (b.hasAttribute("data-clear")) cravingSet.clear();
    else { const k = b.dataset.k; cravingSet.has(k) ? cravingSet.delete(k) : cravingSet.add(k); }
    renderCravings(); applyFilters();
  });

  // cartões
  cardsEl.innerHTML = RR.sabores.map(s => {
    const t = RR.tiers[s.tier];
    const tags = [];
    if (s.tier === "t61") tags.push(`<span class="card__tag tag--promo">Promo</span>`);
    if (s.destaque) tags.push(`<span class="card__tag tag--vip">Da casa</span>`);
    if (s.veg) tags.push(`<span class="card__tag tag--veg">Sem carne</span>`);
    if (s.doce) tags.push(`<span class="card__tag tag--doce">Doce</span>`);
    return `<article class="card reveal" data-id="${s.id}">
      <div class="card__tags">${tags.join("")}</div>
      ${RR.fotos[s.id]
        ? `<img class="card__pizza card__photo" src="${RR.fotos[s.id]}" alt="Pizza ${s.nome}" loading="lazy" width="150" height="150">`
        : `<svg class="card__pizza" viewBox="-205 -205 410 410" role="img" aria-label="Pizza ${s.nome}" data-lazy></svg>`}
      <div class="card__main">
        <h3>${s.nome}</h3>
        <p class="card__ing">${ingText(s)}</p>
        <button class="card__see" type="button">ver montando →</button>
      </div>
      <div class="card__foot">
        <div class="card__prices">
          <div><small>Grande</small><strong>${RR.brl(t.grande)}</strong></div>
          <div><small>Big</small><strong>${RR.brl(t.big)}</strong></div>
        </div>
        <button class="card__add" type="button" aria-label="Adicionar ${s.nome} grande ao pedido">+</button>
      </div>
    </article>`;
  }).join("");
  $$(".card", cardsEl).forEach(el => revObs.observe(el));

  // desenha as pizzas dos cartões só quando aparecem
  const lazyObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const svg = e.target, id = svg.closest(".card").dataset.id;
      RR.Pizza.render(svg, { a: RR.byId(id), animate: false });
      svg.removeAttribute("data-lazy");
      lazyObs.unobserve(svg);
    });
  }, { rootMargin: "300px" });
  $$("svg.card__pizza", cardsEl).forEach(s => lazyObs.observe(s));

  cardsEl.addEventListener("click", e => {
    const card = e.target.closest(".card"); if (!card) return;
    const s = RR.byId(card.dataset.id);
    if (e.target.closest(".card__add")) addToCart(s, null, "grande", $(".card__pizza", card));
    else if (e.target.closest(".card__see, .card__pizza")) loadInBuilder(s);
  });

  // efeito 3D nos cartões
  if (finePointer && !reduced) {
    cardsEl.addEventListener("pointermove", e => {
      const card = e.target.closest(".card"); if (!card) return;
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      card.style.setProperty("--ry", ((x - 0.5) * 10).toFixed(2) + "deg");
      card.style.setProperty("--rx", ((0.5 - y) * 10).toFixed(2) + "deg");
      card.style.setProperty("--mx", (x * 100).toFixed(1) + "%");
      card.style.setProperty("--my", (y * 100).toFixed(1) + "%");
    });
    cardsEl.addEventListener("pointerout", e => {
      const card = e.target.closest(".card");
      if (card && !card.contains(e.relatedTarget)) { card.style.setProperty("--rx", "0deg"); card.style.setProperty("--ry", "0deg"); }
    });
  }

  function applyFilters() {
    const f = filterDefs.find(x => x.id === curFilter);
    let n = 0;
    $$(".card", cardsEl).forEach(card => {
      const s = RR.byId(card.dataset.id);
      const ok = f.test(s) && [...cravingSet].every(k => s.ing.includes(k));
      card.classList.toggle("is-hidden", !ok);
      if (ok) { n++; card.classList.add("is-in"); }
      $(".card__ing", card).innerHTML = ingText(s, cravingSet);
    });
    const crave = cravingSet.size ? ` com ${listText([...cravingSet].map(k => ingName(k).toLowerCase()))}` : "";
    $("#menuCount").textContent = n
      ? `${n} sabor${n > 1 ? "es" : ""}${crave}`
      : `Nenhum sabor${crave} nessa categoria. Tente o meio a meio! 😉`;
  }
  applyFilters();

  /* =========================================================
     Roleta
     ========================================================= */
  (function roulette() {
    const reel = $("#reel"), btn = $("#spinBtn"), take = $("#rouletteTake"), res = $("#rouletteResult"), machine = $("#slotMachine");
    const H = () => reel.firstElementChild ? reel.firstElementChild.offsetHeight : 96;
    let chosen = null, spinning = false;
    reel.innerHTML = `<li>🍕 ? 🍕</li>`;
    btn.addEventListener("click", () => {
      if (spinning) return;
      spinning = true; take.hidden = true; machine.classList.remove("is-win");
      res.innerHTML = "Girando…";
      const pool = RR.sabores;
      chosen = pool[Math.floor(Math.random() * pool.length)];
      const names = [];
      for (let i = 0; i < 34; i++) names.push(pool[Math.floor(Math.random() * pool.length)].nome);
      names.push(chosen.nome);
      reel.style.transition = "none";
      reel.style.transform = "translateY(0)";
      reel.innerHTML = names.map(n => `<li>${n}</li>`).join("");
      void reel.offsetWidth;
      const dist = (names.length - 1) * H();
      reel.style.transition = reduced ? "none" : "transform 3.4s cubic-bezier(.12,.75,.12,1)";
      reel.style.transform = `translateY(-${dist}px)`;
      setTimeout(() => {
        spinning = false;
        machine.classList.add("is-win");
        res.innerHTML = `Deu <b>${chosen.nome}</b>! ${ingText(chosen)} · ${RR.brl(RR.preco(chosen, "grande"))}`;
        take.hidden = false;
        confetti($(".roulette__box"));
      }, reduced ? 50 : 3500);
    });
    take.addEventListener("click", () => chosen && loadInBuilder(chosen));
  })();

  function confetti(box) {
    if (reduced) return;
    const em = ["🍕", "🧀", "🍅", "🌿", "🫒", "🔥"];
    for (let i = 0; i < 26; i++) {
      const c = document.createElement("span");
      c.className = "confetti";
      c.textContent = em[i % em.length];
      c.style.left = Math.random() * 100 + "%";
      c.style.setProperty("--dx", (Math.random() * 160 - 80) + "px");
      c.style.setProperty("--rot", (Math.random() * 720 - 360) + "deg");
      c.style.animationDelay = Math.random() * 0.4 + "s";
      box.appendChild(c);
      setTimeout(() => c.remove(), 2200);
    }
  }

  /* =========================================================
     Contadores
     ========================================================= */
  const countObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target, k = el.dataset.count;
      const target = k === "years" ? new Date().getFullYear() - cfg.desde : k === "flavors" ? RR.sabores.length : +k;
      const t0 = performance.now(), dur = reduced ? 1 : 1400;
      const step = now => {
        const p = Math.min(1, (now - t0) / dur);
        el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      countObs.unobserve(el);
    });
  }, { threshold: 0.6 });
  $$("[data-count]").forEach(el => countObs.observe(el));

  /* =========================================================
     Pedido (carrinho)
     ========================================================= */
  const CART_KEY = "rr-pedido-v1", INFO_KEY = "rr-cliente-v1";
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch (_) { cart = []; }
  cart = cart.filter(i => RR.byId(i.a) && (!i.b || RR.byId(i.b)));

  const itemPrice = i => {
    const pa = RR.preco(RR.byId(i.a), i.size);
    return i.b ? Math.max(pa, RR.preco(RR.byId(i.b), i.size)) : pa;
  };
  const itemName = i => i.b ? `½ ${RR.byId(i.a).nome} + ½ ${RR.byId(i.b).nome}` : RR.byId(i.a).nome;
  const save = () => { try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (_) {} };

  function addToCart(a, b, size, fromEl) {
    const key = [a.id, b ? b.id : "", size].join("|");
    const found = cart.find(i => i.key === key);
    if (found) found.qty++;
    else cart.push({ key, a: a.id, b: b ? b.id : null, size, qty: 1 });
    save(); renderCart();
    flyToCart(fromEl, a, b);
    toast(`${b ? "Meio a meio" : a.nome} (${size === "big" ? "Big" : "Grande"}) no pedido! 🍕`);
  }

  function flyToCart(fromEl, a, b) {
    const btn = $("#cartBtn");
    const bump = () => { btn.classList.remove("bump"); void btn.offsetWidth; btn.classList.add("bump"); };
    if (reduced || !fromEl) return bump();
    const r = fromEl.getBoundingClientRect(), t = btn.getBoundingClientRect();
    const fly = document.createElement("div");
    fly.className = "fly";
    fly.innerHTML = `<svg viewBox="-205 -205 410 410"></svg>`;
    RR.Pizza.render(fly.firstChild, { a, b, animate: false });
    const sz = 80;
    fly.style.left = (r.left + r.width / 2 - sz / 2) + "px";
    fly.style.top = (r.top + r.height / 2 - sz / 2) + "px";
    fly.style.transform = `scale(${Math.min(3, r.width / sz)})`;
    document.body.appendChild(fly);
    requestAnimationFrame(() => requestAnimationFrame(() => {
      const dx = t.left + t.width / 2 - (r.left + r.width / 2);
      const dy = t.top + t.height / 2 - (r.top + r.height / 2);
      fly.style.transform = `translate(${dx}px, ${dy}px) scale(.25)`;
      fly.style.opacity = ".6";
    }));
    setTimeout(() => { fly.remove(); bump(); }, 820);
  }

  function renderCart() {
    const count = cart.reduce((n, i) => n + i.qty, 0);
    const btn = $("#cartBtn");
    $("#cartCount").textContent = count;
    btn.classList.toggle("has-items", count > 0);
    btn.setAttribute("aria-label", `Abrir pedido (${count} ${count === 1 ? "pizza" : "pizzas"})`);
    const empty = !cart.length;
    $("#orderEmpty").hidden = !empty;
    $("#checkout").hidden = empty;
    $("#drawerFoot").hidden = empty;
    const list = $("#orderList");
    list.innerHTML = cart.map((i, idx) => `<li data-idx="${idx}">
        <svg viewBox="-205 -205 410 410" aria-hidden="true"></svg>
        <div><b>${itemName(i)}</b><small>${i.size === "big" ? "Big" : "Grande"} · ${RR.brl(itemPrice(i))} cada</small>
          <div class="qty"><button type="button" data-q="-1" aria-label="Diminuir">−</button><span>${i.qty}</span><button type="button" data-q="1" aria-label="Aumentar">+</button></div>
        </div>
        <div class="o-right"><span class="o-price">${RR.brl(itemPrice(i) * i.qty)}</span></div>
      </li>`).join("");
    $$("li", list).forEach((li, idx) => {
      const i = cart[idx];
      RR.Pizza.render($("svg", li), { a: RR.byId(i.a), b: i.b ? RR.byId(i.b) : null, animate: false });
    });
    $("#orderTotal").textContent = RR.brl(cart.reduce((s, i) => s + itemPrice(i) * i.qty, 0));
  }

  $("#orderList").addEventListener("click", e => {
    const b = e.target.closest("[data-q]"); if (!b) return;
    const idx = +b.closest("li").dataset.idx;
    cart[idx].qty += +b.dataset.q;
    if (cart[idx].qty <= 0) cart.splice(idx, 1);
    save(); renderCart();
  });

  // abrir / fechar gaveta
  const drawer = $("#drawer");
  let lastFocus = null;
  const openDrawer = () => {
    lastFocus = document.activeElement;
    document.body.classList.add("drawer-open", "is-locked");
    drawer.setAttribute("aria-hidden", "false");
    setTimeout(() => $("#drawerClose").focus(), 50);
  };
  const closeDrawer = () => {
    document.body.classList.remove("drawer-open", "is-locked");
    drawer.setAttribute("aria-hidden", "true");
    if (lastFocus) lastFocus.focus();
  };
  $("#cartBtn").addEventListener("click", openDrawer);
  $("#drawerClose").addEventListener("click", closeDrawer);
  $("#drawerBg").addEventListener("click", closeDrawer);
  $("#emptyGo").addEventListener("click", closeDrawer);
  document.addEventListener("keydown", e => { if (e.key === "Escape" && document.body.classList.contains("drawer-open")) closeDrawer(); });

  // formulário
  const form = $("#checkout");
  try {
    const info = JSON.parse(localStorage.getItem(INFO_KEY)) || {};
    ["nome", "endereco", "ref"].forEach(k => { if (info[k]) form.elements[k].value = info[k]; });
  } catch (_) {}
  const pay = $("#payment");
  pay.addEventListener("change", () => { $("#trocoWrap").hidden = pay.value !== "Dinheiro"; });

  $("#sendOrder").addEventListener("click", () => {
    const fe = form.elements;
    let bad = null;
    ["nome", "endereco"].forEach(k => {
      const el = fe[k];
      el.classList.remove("is-invalid");
      if (!el.value.trim()) { void el.offsetWidth; el.classList.add("is-invalid"); bad = bad || el; }
    });
    if (bad) { bad.focus(); toast("Preencha nome e endereço para entregarmos 😉"); return; }
    try { localStorage.setItem(INFO_KEY, JSON.stringify({ nome: fe.nome.value, endereco: fe.endereco.value, ref: fe.ref.value })); } catch (_) {}

    const total = cart.reduce((s, i) => s + itemPrice(i) * i.qty, 0);
    const lines = [
      "Olá, RR Pizzaria! 🍕 Quero fazer um pedido:",
      "",
      ...cart.map(i => `• ${i.qty}x Pizza ${i.size === "big" ? "BIG" : "GRANDE"} — ${itemName(i)} — ${RR.brl(itemPrice(i) * i.qty)}`),
      "",
      `Borda: ${fe.borda.value}`,
      `*Total das pizzas: ${RR.brl(total)}* (+ taxa de entrega)`,
      "",
      `👤 Nome: ${fe.nome.value.trim()}`,
      `📍 Endereço: ${fe.endereco.value.trim()}${fe.ref.value.trim() ? " — " + fe.ref.value.trim() : ""}`,
      `💳 Pagamento: ${fe.pagamento.value}${fe.pagamento.value === "Dinheiro" && fe.troco.value.trim() ? " (troco para R$ " + fe.troco.value.trim() + ")" : ""}`
    ];
    if (fe.obs.value.trim()) lines.push(`📝 Obs.: ${fe.obs.value.trim()}`);
    window.open(waLink(lines.join("\n")), "_blank", "noopener");
  });

  /* ---------- início ---------- */
  renderCart();
  renderBuilder(false);
  setSize("grande");
  // anima a pizza do montador quando ela aparece pela primeira vez
  const bObs = new IntersectionObserver(([e]) => {
    if (e.isIntersecting) { renderBuilder(true); bObs.disconnect(); }
  }, { threshold: 0.4 });
  bObs.observe(builderSvg);
})();
