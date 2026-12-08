{
  const $ = id => document.getElementById(id);
  const crear = (tag, texto, clase) => {
    const e = document.createElement(tag);
    if (texto) e.textContent = texto;
    if (clase) e.className = clase;
    return e;
  };
  const EASE_OUT = "cubic-bezier(0.23,1,0.32,1)";
  const EASE_IN_OUT = "cubic-bezier(0.77,0,0.175,1)";

  /* ---------- Movimiento ----------
     Si el equipo del visitante pide menos movimiento, la web lo respeta y le ofrece un botón para activarlo. */
  const pideMenos = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let guardado = null;
  try { guardado = localStorage.getItem("movimiento"); } catch {}
  const suave = { matches: pideMenos && guardado !== "si" && !location.search.includes("movimiento=si") };
  const pintarMover = () => {
    document.documentElement.classList.toggle("suave", suave.matches);
    $("mover").textContent = suave.matches ? "Activar animaciones" : "Quitar animaciones";
  };
  $("mover").hidden = !pideMenos;
  pintarMover();
  $("mover").addEventListener("click", () => {
    suave.matches = !suave.matches;
    try { localStorage.setItem("movimiento", suave.matches ? "no" : "si"); } catch {}
    pintarMover();
    entrar(vistas[actual]);
  });

  /* ---------- Cambio de página ----------
     Desde Inicio, la figura de cada página crece hasta llenar la pantalla; al volver, se encoge a su lugar.
     Entre las demás páginas, deslizamiento desvanecido. */
  const nombres = ["inicio", "nosotros", "trabajos", "contacto"];
  const vistas = nombres.map(n => $("v-" + n));
  const enlaces = [...document.querySelectorAll("nav a")];
  const tela = $("tela");
  const figuras = [null, "disco", "bloque", "pico"].map(c => c && document.querySelector("." + c));
  let actual = -1, turno = 0, vivas = [];

  const animar = (e, cuadros, opciones) => { const a = e.animate(cuadros, opciones); vivas.push(a); return a; };

  // El contenido sube en orden, una pieza tras otra
  const entrar = (vista, espera = 0) => {
    if (suave.matches) { animar(vista, [{ opacity: 0 }, { opacity: 1 }], { duration: 250, easing: "ease" }); return; }
    const marcadas = [...vista.querySelectorAll("[data-e]")];
    const piezas = marcadas.length ? marcadas : [...(vista.querySelector(".panel:not([hidden])") || vista).children].filter(e => e.getClientRects().length);
    piezas.slice(0, 8).forEach((e, i) => animar(e,
      [{ opacity: 0, transform: "translateY(28px)" }, { opacity: 1, transform: "none" }],
      { duration: 600, delay: espera + i * 70, fill: "backwards", easing: EASE_OUT }));
    if (vista !== vistas[0]) return;
    animar($("p-foto"), [{ clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0)" }], { duration: 800, delay: espera + 120, fill: "backwards", easing: EASE_IN_OUT });
    figuras.slice(1).forEach((f, i) => animar(f, [{ opacity: 0, scale: .9 }, { opacity: 1, scale: 1 }], { duration: 700, delay: espera + 260 + i * 80, fill: "backwards", easing: EASE_OUT }));
  };

  // Recorte de la tela: en el sitio de la figura, o tan grande que cubre toda la página
  const recortes = n => {
    const v = vistas[0].getBoundingClientRect(), f = figuras[n].getBoundingClientRect();
    const t = f.width, x = f.left - v.left + t / 2;
    const y = f.top - v.top + (n === 3 ? t * .691 : t / 2); // el centro del triángulo queda más abajo
    const lejos = Math.hypot(Math.max(x, v.width - x), Math.max(y, v.height - y)) + 4;
    if (n === 1) return [t / 2, lejos].map(r => `circle(${r}px at ${x}px ${y}px)`);
    const puntos = n === 2 ? [[-.5, -.5], [.5, -.5], [.5, .5], [-.5, .5]] : [[0, -.691], [.5, .309], [-.5, .309]];
    return [t, lejos / (n === 2 ? .5 : .309)].map(k => `polygon(${puntos.map(([a, b]) => `${x + a * k}px ${y + b * k}px`).join(",")})`);
  };
  const fin = (a, ms) => Promise.race([a.finished.catch(() => {}), new Promise(ok => setTimeout(ok, ms + 200))]);
  const limpiar = () => {
    vivas.forEach(a => a.cancel());
    vivas = [];
    tela.className = "tela";
    vistas.forEach(v => v.classList.remove("sale"));
  };

  const ir = async (n, enfocar) => {
    if (n === actual) return;
    const antes = actual, mio = ++turno;
    limpiar(); // un segundo toque termina el cambio anterior y empieza el nuevo
    actual = n;
    enlaces.forEach((a, i) => i === n ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
    vistas.forEach((v, i) => { v.classList.toggle("actual", i === n); v.inert = i !== n; });
    vistas[n].scrollTop = 0;
    if (antes >= 0 && enfocar) vistas[n].focus({ preventScroll: true });
    if (antes < 0 || suave.matches) { entrar(vistas[n]); return; }

    const sale = vistas[antes], entra = vistas[n];
    sale.classList.add("sale");
    let ultima, ms;
    if (antes === 0) {
      sale.scrollTop = 0;
      const [chica, grande] = recortes(n);
      tela.className = `tela activa t${n}`;
      animar(tela, [{ clipPath: chica }, { clipPath: grande }], { duration: 750, fill: "both", easing: EASE_IN_OUT });
      [...sale.querySelectorAll(".lema,.foto,.mando,.mover"), ...figuras.filter((f, i) => f && i !== n)].forEach(e =>
        animar(e, [{ opacity: 1 }, { opacity: 0 }], { duration: 320, delay: 80, fill: "both", easing: EASE_OUT }));
      ms = 1150;
      ultima = animar(entra, [{ opacity: 0, transform: "translateY(36px)" }, { opacity: 1, transform: "none" }], { duration: 500, delay: 650, fill: "both", easing: EASE_OUT });
    } else if (n === 0) {
      const [chica, grande] = recortes(antes);
      tela.className = `tela activa t${antes}`;
      animar(sale, [{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(36px)" }], { duration: 280, fill: "both", easing: EASE_OUT });
      ms = 950;
      ultima = animar(tela, [{ clipPath: grande }, { clipPath: chica }], { duration: 750, delay: 200, fill: "both", easing: EASE_IN_OUT });
      entrar(entra, 560);
      return fin(ultima, ms).then(() => { if (mio === turno) { tela.className = "tela"; sale.classList.remove("sale"); } });
    } else {
      const lado = n > antes ? 1 : -1;
      ms = 720;
      animar(sale, [{ opacity: 1, transform: "none" }, { opacity: 0, transform: `translateX(${lado * -8}%)` }], { duration: 240, fill: "both", easing: EASE_OUT });
      ultima = animar(entra, [{ opacity: 0, transform: `translateX(${lado * 14}%)` }, { opacity: 1, transform: "none" }], { duration: 560, delay: 160, fill: "both", easing: EASE_OUT });
    }
    await fin(ultima, ms);
    if (mio === turno) limpiar();
  };
  const leer = () => Math.max(0, nombres.indexOf(location.hash.slice(1)));
  addEventListener("hashchange", () => ir(leer(), true));

  /* ---------- Subpestañas ---------- */
  for (const grupo of document.querySelectorAll("[role=tablist]")) {
    const tabs = [...grupo.children];
    const elegir = (n, teclado) => {
      const antes = tabs.findIndex(t => t.getAttribute("aria-selected") === "true");
      tabs.forEach((t, i) => {
        t.setAttribute("aria-selected", i === n);
        t.tabIndex = i === n ? 0 : -1;
        $(t.getAttribute("aria-controls")).hidden = i !== n;
      });
      if (n === antes) return;
      grupo.scrollLeft = tabs[n].offsetLeft - grupo.offsetLeft - 40;
      grupo.closest(".vista").scrollTop = 0;
      if (teclado) return tabs[n].focus({ preventScroll: true });
      const x = suave.matches ? 0 : n > antes ? 32 : -32;
      $(tabs[n].getAttribute("aria-controls")).animate(
        [{ opacity: 0, transform: `translateX(${x}px)` }, { opacity: 1, transform: "none" }],
        { duration: 280, easing: EASE_OUT });
    };
    tabs.forEach((t, i) => {
      t.addEventListener("click", () => elegir(i));
      t.addEventListener("keydown", e => {
        const paso = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
        if (paso) { e.preventDefault(); elegir((i + paso + tabs.length) % tabs.length, true); }
      });
    });
    elegir(0);
  }

  // En celular, Contáctanos se divide en dos pestañas; este botón abre la de cotización
  $("ir-coti").addEventListener("click", () => $("t-coti").click());

  /* ---------- Trabajos realizados (datos en obras.js) ---------- */
  const lista = $("lista");
  const botones = OBRAS.map((o, i) => {
    if (i === 0) lista.append(crear("h3", "En ejecución, 2026"));
    else if (!o.vigente && OBRAS[i - 1].vigente) lista.append(crear("h3", "Realizados"));
    const b = crear("button", o.nombre);
    b.type = "button";
    b.addEventListener("click", () => mostrar(i, true));
    lista.append(b);
    return b;
  });
  let pedido = 0;
  const mostrar = async (n, animar) => {
    const o = OBRAS[n], turno = ++pedido;
    botones.forEach((b, i) => b.setAttribute("aria-pressed", i === n));
    $("o-nombre").textContent = o.nombre;
    $("o-estado").textContent = o.vigente ? "En ejecución, 2026" : "Realizado";
    $("o-alcance").textContent = o.alcance;
    $("o-otras").textContent = o.otras ? "También con " + o.cliente + ": " + o.otras + "." : "";
    $("o-datos").replaceChildren(...[["Empresa", o.cliente], ["Contacto", o.contacto], ["Ubicación", o.lugar], ["Área aprox.", o.area]]
      .filter(d => d[1]).map(([t, d]) => { const f = crear("div"); f.append(crear("dt", t), crear("dd", d)); return f; }));
    const fotos = o.fotos.map((f, i) => {
      const img = crear("img");
      img.alt = `${o.nombre}, foto ${i + 1} de ${o.fotos.length}`;
      return img;
    });
    // Espera las fotos para que el cambio no descubra un hueco vacío
    const cargas = fotos.map((img, i) => new Promise(ok => { img.onload = img.onerror = ok; img.src = `assets/${o.fotos[i]}.jpg`; setTimeout(ok, 1500); }));
    if (animar) await Promise.all(cargas);
    if (turno !== pedido) return;
    $("galeria").replaceChildren(...fotos);
    if (animar) fotos.forEach((img, i) => img.animate(
      suave.matches ? [{ opacity: 0 }, { opacity: 1 }] : [{ clipPath: "inset(0 0 0 100%)" }, { clipPath: "inset(0)" }],
      { duration: suave.matches ? 250 : 450, delay: i * 50, fill: "backwards", easing: EASE_IN_OUT }));
  };
  mostrar(0);

  /* ---------- Portada: obras en ejecución ---------- */
  const portada = OBRAS.filter(o => o.vigente);
  let lamina = 0;
  const pasar = async paso => {
    const n = lamina = (lamina + paso + portada.length) % portada.length;
    const o = portada[n], img = crear("img");
    const texto = o.nombre + (o.lugar ? ", " + o.lugar.toLowerCase() : "");
    img.alt = texto;
    await new Promise(ok => { img.onload = img.onerror = ok; img.src = `assets/${o.fotos[0]}.jpg`; setTimeout(ok, 1500); });
    if (n !== lamina) return;
    $("p-titulo").textContent = texto;
    $("escena").dataset.n = n; // el disco y el bloque cambian de lugar (estilo.css)
    $("p-foto").append(img);
    while ($("p-foto").children.length > 2) $("p-foto").firstElementChild.remove();
    const anim = img.animate(
      suave.matches ? [{ opacity: 0 }, { opacity: 1 }] : [{ clipPath: paso > 0 ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)" }, { clipPath: "inset(0)" }],
      { duration: suave.matches ? 250 : 700, easing: EASE_IN_OUT });
    anim.finished.then(() => { while (img.previousElementSibling) img.previousElementSibling.remove(); }, () => {});
  };
  $("p-antes").addEventListener("click", () => pasar(-1));
  $("p-despues").addEventListener("click", () => pasar(1));
  ir(leer());

  /* ---------- Clientes ---------- */
  $("clientes").append(...CLIENTES.map(([empresa, proyecto, trabajo, contacto]) => {
    const li = crear("li"), a = crear("div"), b = crear("div");
    a.append(crear("b", empresa), crear("span", proyecto));
    b.append(crear("span", trabajo), crear("span", contacto));
    li.append(a, b);
    return li;
  }));

  /* ---------- Copiar y cotizar ---------- */
  const copiar = async (texto, listo) => {
    try { await navigator.clipboard.writeText(texto); return listo; }
    catch { return "No se pudo copiar. Seleccione el texto y cópielo."; }
  };
  for (const b of document.querySelectorAll("[data-copia]")) b.addEventListener("click", async () => {
    const r = await copiar(b.dataset.copia, "Copiado");
    b.textContent = r === "Copiado" ? r : "No se pudo";
    setTimeout(() => { b.textContent = "Copiar"; }, 1600);
  });

  const form = $("coti"), { nombre, medio } = form.elements;
  const solicitud = () => {
    const d = new FormData(form), v = k => (d.get(k) || "").trim();
    return ["Hola, Marlon:", "", "Quisiera una cotización para mi proyecto.", "",
      ...[["Servicios", d.getAll("servicio").join(", ")], ["Nombre", v("nombre")], ["Empresa", v("empresa")], ["Teléfono o correo", v("medio")],
        ["Ubicación de la obra", v("lugar")], ["Área aproximada", v("area") && v("area") + " m²"], ["Planos", v("planos")], ["Detalles", v("detalle")]]
        .filter(x => x[1]).map(x => x.join(": "))].join("\r\n");
  };
  const valido = () => {
    nombre.setCustomValidity(nombre.value.trim() ? "" : "Escriba su nombre.");
    medio.setCustomValidity(medio.value.trim() ? "" : "Escriba un teléfono o correo para responderle.");
    return form.reportValidity();
  };
  form.addEventListener("input", () => { nombre.setCustomValidity(""); medio.setCustomValidity(""); $("aviso").textContent = ""; });
  form.addEventListener("submit", e => {
    e.preventDefault();
    if (!valido()) return;
    location.href = "mailto:viniciolazaro@gmail.com?subject=" + encodeURIComponent("Solicitud de cotización") + "&body=" + encodeURIComponent(solicitud());
    $("aviso").textContent = "Termine el envío en su aplicación de correo. Si no se abre, use Copiar solicitud.";
  });
  $("c-copiar").addEventListener("click", async () => {
    if (valido()) $("aviso").textContent = await copiar(solicitud(), "Solicitud copiada. Péguela en un mensaje o correo para nosotros.");
  });
}
