/* UNIPAZ — lógica de la interfaz.
   En la app (Tauri) habla con los comandos Rust: estado / vender / recargar /
   guardar_perfil / crear_respaldo / restablecer. Si abres el HTML en un navegador
   (vista previa), usa localStorage con las mismas reglas, para que se vean y se prueben igual. */

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

const PRECIOS = { internet: [120, 210, 330], streaming: [150, 280, 400] };
const DIAS = [8, 15, 30];
const DIA_LABEL = (d) => (d >= 30 ? "1 mes" : `${d} días`);
const CANTIDADES = [1, 2, 3, 5, 10];
const MONTOS = [500, 1000, 3000, 5000];
const fmt = new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 });
const money = (n) => fmt.format(Math.round(n)).replace(/\u00a0/g, " ");
const esHoy = (f) => new Date(f).toDateString() === new Date().toDateString();
const hora = (f) => new Date(f).toLocaleTimeString("es-CO", { hour: "2-digit", minute: "2-digit" });
const fechaCorta = (f) => (esHoy(f) ? `hoy ${hora(f)}` : new Date(f).toLocaleDateString("es-CO", { day: "numeric", month: "short" }) + ` ${hora(f)}`);
const telFmt = (c) => (c.length === 10 ? `${c.slice(0, 3)} ${c.slice(3, 6)} ${c.slice(6)}` : c);
const initials = (name) => name.trim().split(/\s+/).slice(0, 2).map((w) => w[0]?.toUpperCase()).join("") || "U";

const ICO = {
  wifi: '<svg viewBox="0 0 24 24"><path d="M2 9c6-6 14-6 20 0M5 13c4-4 10-4 14 0M9 17c2-2 4-2 6 0M12 20h.01"/></svg>',
  play: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="4"/><path d="M10 9l5 3-5 3z"/></svg>',
  check: '<svg viewBox="0 0 24 24"><path d="M4 13l5 5L20 6"/></svg>',
  warn: '<svg viewBox="0 0 24 24"><path d="M12 3l10 18H2zM12 10v4M12 18h.01"/></svg>',
  bag: '<svg viewBox="0 0 24 24"><path d="M5 8h14l-1 13H6zM9 8V6a3 3 0 016 0v2"/></svg>',
  db: '<svg viewBox="0 0 24 24"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0"/></svg>',
  user: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-8 15-8 16 0"/></svg>',
};

/* ---------------- Estado + persistencia ---------------- */
const LS_KEY = "unipaz-rust-v1";
const iso = (minOffset = 0) => new Date(Date.now() + minOffset * 60000).toISOString();

function estadoDemo() {
  const ventas = [
    { id: 1, servicio: "Internet", cliente: "3104567890", dias: 15, cantidad: 1, precioUnitario: 210, total: 210, fecha: iso(0) },
    { id: 2, servicio: "Streaming", cliente: "user_amir", dias: 8, cantidad: 1, precioUnitario: 150, total: 150, fecha: iso(-87) },
    { id: 3, servicio: "Internet", cliente: "3209876543", dias: 30, cantidad: 1, precioUnitario: 330, total: 330, fecha: iso(-159) },
  ];
  return {
    saldo: 3000 - ventas.reduce((a, v) => a + v.total, 0),
    ganancia: ventas.reduce((a, v) => a + v.total, 0),
    ventas, recargas: [],
    perfil: { nombre: "Ennmanuel Achito", notificarVenta: true, avisarSaldoBajo: true },
    siguienteId: 4,
  };
}

const enTauri = !!(window.__TAURI__?.core?.invoke);
async function invoke(cmd, args) {
  if (enTauri) return window.__TAURI__.core.invoke(cmd, args);
  return apiLocal(cmd, args);
}
function guardarLocal() { localStorage.setItem(LS_KEY, JSON.stringify(estado)); }
function cargarLocal() {
  try { const raw = localStorage.getItem(LS_KEY); if (raw) return JSON.parse(raw); } catch { /* demo */ }
  const demo = estadoDemo(); localStorage.setItem(LS_KEY, JSON.stringify(demo)); return demo;
}
function apiLocal(cmd, args = {}) {
  const s = estado;
  if (cmd === "estado") return s;
  if (cmd === "vender") {
    const precio = PRECIOS[args.servicio][args.duracion - 1];
    const total = precio * args.cantidad;
    const cliente = args.servicio === "internet"
      ? args.cliente.replace(/\D/g, "")
      : args.cliente.trim();
    if (args.servicio === "internet" && cliente.length !== 10) throw "El número de teléfono debe tener 10 dígitos";
    if (args.servicio === "streaming" && !cliente) throw "Escribe el código de usuario";
    if (s.saldo < total) throw "Saldo insuficiente para realizar la venta. Recarga o baja la cantidad.";
    s.saldo -= total; s.ganancia += total;
    s.ventas.push({
      id: s.siguienteId++, servicio: args.servicio === "internet" ? "Internet" : "Streaming",
      cliente, dias: DIAS[args.duracion - 1], cantidad: args.cantidad,
      precioUnitario: precio, total, fecha: new Date().toISOString(),
    });
    guardarLocal(); return s;
  }
  if (cmd === "recargar") {
    if (!(args.monto > 0)) throw "El monto debe ser mayor a 0";
    s.saldo += args.monto; s.recargas.push({ monto: args.monto, fecha: new Date().toISOString() });
    guardarLocal(); return s;
  }
  if (cmd === "guardar_perfil") {
    s.perfil = { nombre: args.nombre.trim(), notificarVenta: args.notificarVenta, avisarSaldoBajo: args.avisarSaldoBajo };
    guardarLocal(); return s;
  }
  if (cmd === "restablecer") { estado = estadoDemo(); guardarLocal(); return estado; }
  if (cmd === "crear_respaldo") {
    const blob = new Blob([JSON.stringify(s, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = `unipaz-respaldo-${new Date().toISOString().slice(0, 19).replace(/[:T]/g, "-")}.json`;
    a.click(); URL.revokeObjectURL(a.href);
    return "Descarga iniciada: unipaz-respaldo (JSON)";
  }
  throw new Error("Comando desconocido: " + cmd);
}

let estado = enTauri ? null : cargarLocal();

/* ---------------- Vistas ---------------- */
const venta = { servicio: "internet", duracion: 0, cantidad: 1 };
let montoRecarga = 500, usaCustom = false;
let filtro = "todos";

function irA(view) {
  $$(".nav-item").forEach((b) => {
    const on = b.dataset.view === view;
    b.classList.toggle("is-active", on);
    b.setAttribute("aria-selected", on);
  });
  $$(".view").forEach((v) => v.classList.toggle("is-active", v.id === view));
  window.scrollTo({ top: 0, behavior: "smooth" });
  if (view === "his") renderHistorial();
}
$$(".nav-item").forEach((b) => b.addEventListener("click", () => irA(b.dataset.view)));
$$("[data-goto]").forEach((b) => b.addEventListener("click", () => irA(b.dataset.goto)));

/* ---------------- Render general ---------------- */
function filaVenta(v) {
  const esInt = v.servicio === "Internet";
  return `<div class="stat-row">
    <span class="tile ${esInt ? "" : "pink"}">${esInt ? ICO.wifi : ICO.play}</span>
    <div><b>${esInt ? telFmt(v.cliente) : escapeHtml(v.cliente)}</b>
    <small>${v.servicio}, ${DIA_LABEL(v.dias)}${v.cantidad > 1 ? ` × ${v.cantidad}` : ""}, ${fechaCorta(v.fecha)}</small></div>
    <span class="money">${money(v.total)}</span></div>`;
}
function escapeHtml(s) { return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
function vacio(texto, icono = ICO.bag) { return `<div class="empty">${icono}<p>${texto}</p></div>`; }

let saldoMostrado = null;
function animarSaldo(hasta) {
  const el = $("#heroSaldo");
  if (saldoMostrado === null || !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const desde = saldoMostrado ?? 0, t0 = performance.now();
    const paso = (t) => {
      const p = Math.min(1, (t - t0) / 650), e = 1 - Math.pow(1 - p, 3);
      el.textContent = money(desde + (hasta - desde) * e);
      if (p < 1) requestAnimationFrame(paso); else saldoMostrado = hasta;
    };
    requestAnimationFrame(paso);
  } else { el.textContent = money(hasta); saldoMostrado = hasta; }
}

function render() {
  const s = estado, nombre = s.perfil.nombre;
  $("#avatarTx").textContent = initials(nombre);
  $("#avatarTx2").textContent = initials(nombre);
  $("#saludo").textContent = `Hola, ${nombre.split(" ")[0]}`;
  $("#perfilNombre").textContent = nombre;

  animarSaldo(s.saldo);
  $("#heroWarn").hidden = !(s.perfil.avisarSaldoBajo && s.saldo < 500);
  $("#statGanancia").textContent = money(s.ganancia);
  $("#statVentas").textContent = s.ventas.length;
  const hoyB = s.ventas.filter((v) => esHoy(v.fecha)).reduce((a, v) => a + v.total, 0);
  $("#trendGanancia").textContent = hoyB ? `+${money(hoyB)} hoy` : "— hoy";
  $("#trendVentas").textContent = s.ventas.length ? `${s.ventas.filter((v) => esHoy(v.fecha)).length} hoy` : "—";
  $("#statTicket").textContent = s.ventas.length ? money(s.ganancia / s.ventas.length) : money(0);

  // Gráfico por duración
  const porDia = DIAS.map((d) => s.ventas.filter((v) => v.dias === d).reduce((a, v) => a + v.cantidad, 0));
  const max = Math.max(1, ...porDia);
  $("#chart").innerHTML = DIAS.map((d, i) =>
    `<div class="bar"><i style="--h:${Math.max(6, (porDia[i] / max) * 86)}%" data-n="${porDia[i] || ""}"></i><span>${DIA_LABEL(d)}<br>${porDia[i] === 1 ? "1 venta" : porDia[i] + " ventas"}</span></div>`).join("");
  $("#chartNote").textContent = s.ventas.length
    ? `Total: ${s.ventas.length} venta(s) · ${money(s.ganancia)} de ganancia.`
    : "Haz tu primera venta para ver el gráfico aquí.";

  $("#ultimasVentas").innerHTML = s.ventas.length
    ? [...s.ventas].reverse().slice(0, 3).map(filaVenta).join("")
    : vacio("Aún no hay ventas. ¡Vende el primer paquete!");

  $("#ultimasRecargas").innerHTML = s.recargas.length
    ? [...s.recargas].reverse().slice(0, 4).map((r) =>
      `<div class="stat-row"><span class="tile lime">${ICO.check}</span><div><b>Recarga</b><small>${fechaCorta(r.fecha)}</small></div><span class="money">+${money(r.monto)}</span></div>`).join("")
    : vacio("Sin recargas registradas. Tus recargas aparecerán aquí.", ICO.db);

  // Datos
  $("#bdVentas").textContent = s.ventas.length;
  $("#bdRecargas").textContent = s.recargas.length;
  const tamKB = Math.max(1, Math.round(new Blob([JSON.stringify(s)]).size / 1024));
  $("#dbSize").textContent = `${tamKB} KB`;
  const ultima = [...s.ventas].reverse()[0]?.fecha;
  $("#dbMeta").textContent = ultima ? `Guardado · última venta ${fechaCorta(ultima)}` : "Guardado automáticamente tras cada movimiento";

  // Campana
  const notifs = notificaciones();
  $("#bellBadge").classList.toggle("on", notifs.length > 0);
  $("#bellBadge").textContent = notifs.length || "";
  renderNotifs(notifs);

  actualizarResumenVenta();
  actualizarResumenRecarga();
}

function notificaciones() {
  const s = estado, out = [];
  const ult = [...s.ventas].reverse()[0];
  if (ult) out.push({ icono: ICO.check, clase: "", titulo: "Venta registrada", sub: `${ult.servicio} ${DIA_LABEL(ult.dias)}, ${hora(ult.fecha)}` });
  if (s.perfil.avisarSaldoBajo && s.saldo < 500)
    out.push({ icono: ICO.warn, clase: "pink", titulo: "Saldo bajo", sub: `Te quedan ${money(s.saldo)}. Recarga pronto.` });
  if (s.ganancia > 0)
    out.push({ icono: ICO.db, clase: "", titulo: "Ganancia acumulada", sub: `Llevas ${money(s.ganancia)} en ${s.ventas.length} venta(s).` });
  if (!s.recargas.length)
    out.push({ icono: ICO.warn, clase: "pink", titulo: "Haz tu respaldo", sub: "Aún no hay copia de tus datos." });
  return out;
}
function renderNotifs(lista) {
  $("#notifList").innerHTML = lista.length
    ? lista.map((n) => `<div class="stat-row"><span class="tile ${n.clase}">${n.icono}</span><div><b>${n.titulo}</b><small>${n.sub}</small></div></div>`).join("")
    : vacio("Sin notificaciones por ahora.", ICO.check);
}

/* ---------------- Vender ---------------- */
function renderPlanes() {
  $("#optsPlan").innerHTML = DIAS.map((d, i) =>
    `<button type="button" class="opt ${venta.duracion === i ? "is-selected" : ""}" data-dur="${i}" role="radio" aria-checked="${venta.duracion === i}">
       <b>${DIA_LABEL(d)}</b><span class="price">${money(PRECIOS[venta.servicio][i])}</span>
     </button>`).join("");
  $$("#optsPlan .opt").forEach((b) => b.addEventListener("click", () => { venta.duracion = +b.dataset.dur; renderPlanes(); actualizarResumenVenta(); }));
}
function renderCantidades() {
  $("#optsQty").innerHTML = CANTIDADES.map((c) =>
    `<button type="button" class="opt ${venta.cantidad === c ? "is-selected" : ""}" data-qty="${c}" role="radio" aria-checked="${venta.cantidad === c}">${c}</button>`).join("");
  $$("#optsQty .opt").forEach((b) => b.addEventListener("click", () => { venta.cantidad = +b.dataset.qty; renderCantidades(); $("#qtyOut").value = venta.cantidad; actualizarResumenVenta(); }));
  $("#qtyOut").textContent = venta.cantidad;
}
function clienteValido() {
  const c = $("#cliente").value;
  return venta.servicio === "internet" ? c.replace(/\D/g, "").length === 10 : c.trim().length > 0;
}
function actualizarResumenVenta() {
  const precio = PRECIOS[venta.servicio][venta.duracion];
  const total = precio * venta.cantidad;
  const alcanza = estado.saldo >= total;
  $("#payTotal").textContent = money(total);
  $("#payConcepto").textContent = `${venta.servicio === "internet" ? "Internet" : "Streaming"} · ${DIA_LABEL(DIAS[venta.duracion])}`;
  $("#payUnitario").textContent = money(precio);
  $("#payCantidad").textContent = `× ${venta.cantidad}`;
  $("#paySaldo").textContent = money(estado.saldo);
  $("#payDespues").textContent = money(estado.saldo - total);
  $("#payDespues").style.color = alcanza ? "" : "#ff8fab";
  $("#payWarn").hidden = alcanza;
  $("#btnConfirmar").toggleAttribute("disabled", !alcanza);
  const esInt = venta.servicio === "internet";
  $("#clienteLabel").textContent = esInt ? "Cliente · teléfono" : "Cliente · código de usuario";
  const inp = $("#cliente");
  inp.placeholder = esInt ? "Teléfono de 10 dígitos" : "Código de usuario (ej. user_amir)";
  inp.inputMode = esInt ? "numeric" : "text";
  $("#clienteHelp").textContent = esInt ? "10 dígitos, sin espacios ni guiones." : "El código que te pasa el cliente, tal cual.";
  inp.classList.toggle("invalid", inp.dataset.touched === "1" && !clienteValido());
}

$$("#optsServicio .opt").forEach((b) => b.addEventListener("click", () => {
  venta.servicio = b.dataset.service;
  $$("#optsServicio .opt").forEach((x) => {
    const on = x === b;
    x.classList.toggle("is-selected", on); x.setAttribute("aria-checked", on);
  });
  $("#cliente").dataset.touched = ""; $("#clienteError").hidden = true;
  renderPlanes(); actualizarResumenVenta();
}));
$("#cliente").addEventListener("input", (e) => {
  if (venta.servicio === "internet") {
    const d = e.target.value.replace(/\D/g, "").slice(0, 10);
    e.target.value = d.length > 6 ? `${d.slice(0, 3)} ${d.slice(3, 6)} ${d.slice(6)}` : d;
  }
  actualizarResumenVenta();
});
$("#cliente").addEventListener("blur", (e) => { e.target.dataset.touched = "1"; actualizarResumenVenta(); });
$("#qtyMinus").addEventListener("click", () => { venta.cantidad = Math.max(1, venta.cantidad - 1); renderCantidades(); actualizarResumenVenta(); });
$("#qtyPlus").addEventListener("click", () => { venta.cantidad = Math.min(100, venta.cantidad + 1); renderCantidades(); actualizarResumenVenta(); });

$("#saleForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const inp = $("#cliente"); inp.dataset.touched = "1";
  if (!clienteValido()) {
    const err = $("#clienteError");
    err.innerHTML = `${ICO.warn}<span>${venta.servicio === "internet" ? "El teléfono debe tener 10 dígitos." : "Escribe el código de usuario."}</span>`;
    err.hidden = false; inp.classList.add("invalid"); inp.focus(); return;
  }
  $("#clienteError").hidden = true;
  const precio = PRECIOS[venta.servicio][venta.duracion], total = precio * venta.cantidad;
  const clienteTxt = venta.servicio === "internet" ? telFmt(inp.value.replace(/\D/g, "")) : inp.value.trim();
  try {
    estado = await invoke("vender", { servicio: venta.servicio, duracion: venta.duracion + 1, cantidad: venta.cantidad, cliente: inp.value });
    if (!enTauri) guardarLocal();
    render();
    abrirOk("Venta realizada", `${venta.servicio === "internet" ? "Internet" : "Streaming"} · ${DIA_LABEL(DIAS[venta.duracion])} × ${venta.cantidad} para ${clienteTxt} — ${money(total)}. Saldo restante: ${money(estado.saldo)}.`);
    inp.value = ""; inp.dataset.touched = "";
  } catch (err) { toast(String(err), true); }
});

/* ---------------- Recargar ---------------- */
function renderMontos() {
  $("#optsMonto").innerHTML = MONTOS.map((m) =>
    `<button type="button" class="opt ${!usaCustom && montoRecarga === m ? "is-selected" : ""}" data-monto="${m}" role="radio" aria-checked="${!usaCustom && montoRecarga === m}"><b>${money(m)}</b></button>`).join("");
  $$("#optsMonto .opt").forEach((b) => b.addEventListener("click", () => {
    montoRecarga = +b.dataset.monto; usaCustom = false; $("#montoCustom").value = "";
    $("#montoError").hidden = true; renderMontos(); actualizarResumenRecarga();
  }));
}
$("#montoCustom").addEventListener("input", (e) => {
  const v = parseInt(e.target.value, 10);
  usaCustom = e.target.value.trim() !== "";
  montoRecarga = Number.isFinite(v) ? v : 0;
  $("#montoError").hidden = !(usaCustom && !(montoRecarga > 0));
  renderMontos(); actualizarResumenRecarga();
});
function actualizarResumenRecarga() {
  $("#recSaldo").textContent = money(estado.saldo);
  $("#recDespues").textContent = money(estado.saldo + (montoRecarga > 0 ? montoRecarga : 0));
}
$("#btnRecargar").addEventListener("click", async () => {
  if (!(montoRecarga > 0)) { $("#montoError").hidden = false; $("#montoCustom").focus(); return; }
  try {
    estado = await invoke("recargar", { monto: Math.round(montoRecarga) });
    render();
    abrirOk("Saldo recargado", `Sumaste ${money(montoRecarga)} a la caja. Nuevo saldo disponible: ${money(estado.saldo)}.`);
  } catch (err) { toast(String(err), true); }
});

/* ---------------- Historial ---------------- */
function renderHistorial() {
  const q = $("#buscar").value.trim().toLowerCase();
  const lista = [...estado.ventas].reverse().filter((v) =>
    (filtro === "todos" || v.servicio === filtro) &&
    (!q || v.cliente.toLowerCase().includes(q.replace(/\s/g, "")) || v.servicio.toLowerCase().includes(q)));
  const hoy = lista.filter((v) => esHoy(v.fecha)), antes = lista.filter((v) => !esHoy(v.fecha));
  const bloque = (titulo, arr) => arr.length
    ? `<h3 class="group-title">${titulo}</h3><article class="card list">${arr.map(filaVenta).join("")}</article>` : "";
  $("#historial").innerHTML = lista.length
    ? bloque("Hoy", hoy) + bloque("Anteriores", antes)
    : `<article class="card">${vacio(q || filtro !== "todos" ? "Ninguna venta coincide con ese filtro." : "Todavía no hay ventas registradas.")}</article>`;
}
$("#buscar").addEventListener("input", renderHistorial);
$$("#filtroServicio .chip").forEach((c) => c.addEventListener("click", () => {
  filtro = c.dataset.f;
  $$("#filtroServicio .chip").forEach((x) => x.classList.toggle("is-selected", x === c));
  renderHistorial();
}));

/* ---------------- Datos / perfil / equipo ---------------- */
$("#btnRespaldo").addEventListener("click", async () => {
  try { abrirOk("Respaldo creado", String(await invoke("crear_respaldo"))); }
  catch (err) { toast(String(err), true); }
});
let accionConfirmada = null;
function confirmar(titulo, texto, fn) {
  $("#confirmTitle").textContent = titulo; $("#confirmText").textContent = texto;
  accionConfirmada = fn; $("#dlgConfirm").showModal();
}
$("#btnConfirmDialog").addEventListener("click", async () => {
  $("#dlgConfirm").close();
  if (accionConfirmada) await accionConfirmada();
});
$("#btnRestablecer").addEventListener("click", () => confirmar(
  "Restablecer datos",
  "Se vuelve al saldo de demo ($2.310) con las 3 ventas de ejemplo. Tus ventas actuales se pierden (crea un respaldo antes si quieres conservarlas).",
  async () => {
    try { estado = await invoke("restablecer"); render(); renderHistorial(); toast("Datos de demo restablecidos ✔"); }
    catch (err) { toast(String(err), true); }
  }));

$("#btnGuardarPerfil").addEventListener("click", async () => {
  const nombre = $("#perfilInput").value.trim();
  if (!nombre) { toast("El nombre no puede estar vacío.", true); $("#perfilInput").focus(); return; }
  try {
    estado = await invoke("guardar_perfil", {
      nombre, notificarVenta: $("#swNotifVenta").checked, avisarSaldoBajo: $("#swSaldoBajo").checked,
    });
    render(); abrirOk("Cambios guardados", `Tu perfil ahora se muestra como “${nombre}”.`);
  } catch (err) { toast(String(err), true); }
});

const EQUIPO = ["Freimar David Valencia", "Víctor Manuel Sinisterra", "Isac Amir Caicedo", "Hector Harbey", "Yaneisy Moya Negria"];
$("#equipo").innerHTML = EQUIPO.map((n) =>
  `<div class="stat-row"><span class="avatar" style="width:42px;height:42px;border-radius:14px;font-size:14px">${initials(n)}</span><div><b style="font-size:15px">${n}</b><small>Grupo 2</small></div></div>`).join("");

/* ---------------- Diálogos / toasts ---------------- */
function abrirOk(titulo, texto) {
  $("#okTitle").textContent = titulo; $("#okText").textContent = texto;
  $("#dlgOk").showModal();
}
$("#btnNotif").addEventListener("click", () => $("#dlgNotif").showModal());
$$("[data-close]").forEach((b) => b.addEventListener("click", () => b.closest("dialog").close()));
$$("dialog").forEach((d) => d.addEventListener("click", (e) => { if (e.target === d) d.close(); }));

function toast(msg, esError = false) {
  const t = document.createElement("div");
  t.className = "toast" + (esError ? " err" : "");
  t.innerHTML = `${esError ? ICO.warn : ICO.check}<span>${escapeHtml(msg)}</span>`;
  $("#toasts").appendChild(t);
  setTimeout(() => { t.style.opacity = "0"; t.style.transition = "opacity .3s"; setTimeout(() => t.remove(), 320); }, 3400);
}

/* ---------------- Arranque ---------------- */
(async function init() {
  renderPlanes(); renderCantidades(); renderMontos();
  if (enTauri) { try { estado = await invoke("estado"); } catch { estado = estadoDemo(); } }
  $("#perfilInput").value = estado.perfil.nombre;
  $("#swNotifVenta").checked = !!estado.perfil.notificarVenta;
  $("#swSaldoBajo").checked = !!estado.perfil.avisarSaldoBajo;
  render();
  if (new URLSearchParams(location.search).get("view")) irA(new URLSearchParams(location.search).get("view"));
})();
