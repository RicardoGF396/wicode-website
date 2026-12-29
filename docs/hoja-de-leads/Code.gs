/**
 * wicode · Hoja de leads (Google Apps Script)
 *
 * Recibe por POST los leads del sitio (/api/leads → LEADS_WEBHOOK_URL) y las
 * citas de Cal.com (webhook BOOKING_CREATED / RESCHEDULED / CANCELLED) y los
 * escribe en la pestaña "Leads", con su origen (UTM, gclid, fbclid) para saber
 * qué anuncio trajo cada lead.
 *
 * Llena las columnas por el NOMBRE del encabezado, no por su posición: puedes
 * mover columnas o agregar otras (las que no conoce las deja vacías). Nunca
 * escribe en Responsable ni Notas; Estatus solo lo pone al crear la fila (y lo
 * pasa a "Cita agendada" cuando el lead agenda en Cal.com).
 *
 * Instalación: ver README.md en esta misma carpeta.
 */

const HOJA = "Leads";

/* Encabezados de la hoja, en el orden en que se crean si la hoja está vacía. */
const COLUMNAS = [
  "Folio",
  "Fecha",
  "Tipo",
  "Estatus",
  "Nombre",
  "Empresa",
  "Correo",
  "WhatsApp",
  "Califica",
  "Resumen",
  "Página",
  "Fuente (utm_source)",
  "Medio (utm_medium)",
  "Campaña (utm_campaign)",
  "Término (utm_term)",
  "Contenido (utm_content)",
  "gclid",
  "fbclid",
  "Landing",
  "Referrer",
  "Responsable",
  "Notas",
  "JSON completo",
];

/* Etiquetas legibles de las respuestas del diagnóstico (lib/diagnostico.ts). */
const ETIQUETAS = {
  relacion: { nuevo: "Nuevo", cliente: "Ya es cliente" },
  hoy: { excel: "Excel", whatsapp: "WhatsApp y notas", sistema: "Un sistema que ya no alcanza", papel: "Papel y libretas" },
  dolores: {
    inventario: "Inventario",
    pedidos: "Pedidos y ventas",
    cotizaciones: "Cotizaciones",
    cobranza: "Cobranza",
    rutas: "Rutas y entregas",
    produccion: "Producción",
    clientes: "Clientes",
    reportes: "Reportes",
  },
  equipo: { "1-5": "1 a 5", "6-15": "6 a 15", "16-50": "16 a 50", "50+": "Más de 50" },
  giro: {
    comercio: "Comercio y distribución",
    manufactura: "Manufactura",
    servicios: "Servicios",
    logistica: "Logística",
    salud: "Salud y farmacia",
  },
  momento: { explorando: "Explorando", decidido: "Ya decidió", urgente: "Urgente" },
  mapa: {
    inventario: "Inventario",
    pedidos: "Pedidos",
    cotizaciones: "Cotizaciones",
    cobranza: "Cuentas por cobrar",
    rutas: "Rutas y entregas",
    produccion: "Producción",
    clientes: "Clientes",
    app: "App de campo",
  },
  inversion: {
    "<150": "Menos de $150 mil",
    "150-300": "$150 a $300 mil",
    "300-600": "$300 a $600 mil",
    ">600": "Más de $600 mil",
    nose: "Aún no sabe",
  },
};

function doPost(e) {
  // Llave compartida: la URL del webhook termina en ?key=<LEADS_KEY>
  const key = PropertiesService.getScriptProperties().getProperty("LEADS_KEY");
  if (!key || !e || !e.parameter || e.parameter.key !== key) {
    return respuesta({ ok: false, error: "key" });
  }

  let data;
  try {
    data = JSON.parse(e.postData.contents);
  } catch (err) {
    return respuesta({ ok: false, error: "json" });
  }
  if (!data || typeof data !== "object") return respuesta({ ok: false, error: "json" });

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    if (data.triggerEvent) {
      // Cal.com también manda PING (al probar el webhook) y otros eventos: solo
      // guardamos citas creadas, reagendadas o canceladas.
      if (EVENTOS_CITA[data.triggerEvent]) guardarCita(data);
    } else {
      agregar(filaSitio(data), data);
    }
  } finally {
    lock.releaseLock();
  }
  return respuesta({ ok: true });
}

/* ---------- Leads del sitio ---------- */

function filaSitio(d) {
  const c = d.contacto || {};
  const a = d.attribution || {};
  return {
    Folio: d.id,
    Fecha: fecha(d.ts),
    Tipo: d.kind,
    Estatus: "Nuevo",
    Nombre: c.nombre,
    Empresa: c.empresa,
    Correo: c.correo,
    WhatsApp: c.whatsapp,
    Califica: d.califica === undefined ? "" : d.califica ? "Sí" : "No",
    Resumen: resumen(d),
    Página: d.page,
    "Fuente (utm_source)": a.utm_source,
    "Medio (utm_medium)": a.utm_medium,
    "Campaña (utm_campaign)": a.utm_campaign,
    "Término (utm_term)": a.utm_term,
    "Contenido (utm_content)": a.utm_content,
    gclid: a.gclid || a.gbraid || a.wbraid,
    fbclid: a.fbclid,
    Landing: a.landing || d.landing,
    Referrer: a.referrer,
  };
}

/* Una línea con lo que dijo el lead, según el formulario. */
function resumen(d) {
  const partes = [];
  const add = (k, v) => {
    if (v !== undefined && v !== null && String(v).trim() !== "") partes.push(k + ": " + String(v).trim());
  };
  const et = (grupo, v) => (v && ETIQUETAS[grupo][v]) || v;

  if (d.kind === "diagnostico") {
    const r = d.answers || {};
    add("Relación", et("relacion", r.relacion));
    add("Hoy", r.hoy === "otro" ? r.hoyOtro : et("hoy", r.hoy));
    add("Dolores", (r.dolores || []).map((x) => et("dolores", x)).join(", "));
    add("Equipo", et("equipo", r.equipo));
    add("Giro", r.giro === "otro" ? r.giroOtro : et("giro", r.giro));
    add("Momento", et("momento", r.momento));
    add("Inversión", et("inversion", r.inversion));
    // El sitio manda el mapa como claves ("inventario", "usuarios"…); sin los módulos base.
    add(
      "Mapa",
      (d.mapa || [])
        .map((m) => (typeof m === "string" ? m : m && m.id))
        .filter((m) => m && m !== "usuarios" && m !== "reportes")
        .map((m) => ETIQUETAS.mapa[m] || m)
        .join(", "),
    );
    if (d.prefill && d.prefill.origen) add("Llegó desde", d.prefill.origen);
    if (d.segundos) add("Tardó", d.segundos + " s");
  } else if (d.kind === "contacto") {
    add("Caos", d.caos);
    add("Landing", d.landing);
  } else if (d.kind === "soporte") {
    add("Tipo", d.tipo);
    add("Sistema", d.sistema);
    add("Detalle", d.detalle);
  } else if (d.kind === "waitlist") {
    add("Lista", d.list);
    const k = d.calculadora;
    if (k) {
      add("Caso", k.preset);
      add("Personas", k.personas);
      add("Horas a la semana", k.horas);
      add("Costo por hora", k.costo);
    }
  }
  return partes.join(" · ");
}

/* ---------- Citas de Cal.com ---------- */

const EVENTOS_CITA = {
  BOOKING_CREATED: "Agendada",
  BOOKING_RESCHEDULED: "Reagendada",
  BOOKING_CANCELLED: "Cancelada",
};

/* Cita nueva: agrega una fila "cita" y pasa a "Cita agendada" el lead del
   sitio con el mismo correo, si sigue en "Nuevo" o "Contactado".
   Reagendada o cancelada: actualiza la fila de esa cita. Al reagendar, Cal.com
   le da un uid nuevo y manda el anterior en fromReschedule/rescheduleUid. */
function guardarCita(d) {
  const p = d.payload || {};
  const asistente = (p.attendees && p.attendees[0]) || {};
  const r = p.responses || {};
  // Cal.com manda cada campo como { label, value }; los ocultos llegan sin value.
  const valor = (k) => {
    const v = r[k] && typeof r[k] === "object" ? r[k].value : r[k];
    return typeof v === "string" || typeof v === "number" ? String(v) : "";
  };
  const t = p.tracking || {};
  const m = p.metadata || {};
  const folio = String(p.uid || p.bookingId || "");
  const correo = asistente.email || valor("email");
  const inicio = p.startTime ? Utilities.formatDate(new Date(p.startTime), "America/Mexico_City", "dd/MM/yyyy HH:mm") : "";
  const estatus = { BOOKING_CANCELLED: "Cita cancelada" }[d.triggerEvent] || "Cita agendada";
  const evento = EVENTOS_CITA[d.triggerEvent];
  const meet = (p.metadata && p.metadata.videoCallUrl) || (p.videoCallData && p.videoCallData.url) || "";
  const res = [
    evento + ": " + inicio,
    p.eventTypeTitle || p.title,
    p.additionalNotes || valor("notes"),
    d.triggerEvent === "BOOKING_CANCELLED" && p.cancellationReason ? "Motivo: " + p.cancellationReason : "",
    meet ? "Meet: " + meet : "",
  ]
    .filter(Boolean)
    .join(" · ");

  const h = hoja();
  const enc = encabezados(h);
  const previos = [p.fromReschedule, p.rescheduleUid, folio].filter(Boolean).map(String);
  let existente = 0;
  for (const uid of previos) {
    existente = buscarFila(h, enc, "Folio", uid);
    if (existente) break;
  }
  if (existente) {
    escribir(h, enc, existente, { Folio: folio, Estatus: estatus, Resumen: res, "JSON completo": json(d) });
    return;
  }

  agregar(
    {
      Folio: folio,
      Fecha: fecha(d.createdAt),
      Tipo: "cita",
      Estatus: estatus,
      Nombre: asistente.name || valor("name"),
      Empresa: valor("empresa") || valor("company"),
      Correo: correo,
      WhatsApp: valor("attendeePhoneNumber") || valor("phone") || asistente.phoneNumber,
      Resumen: res,
      "Fuente (utm_source)": t.utm_source || m.utm_source,
      "Medio (utm_medium)": t.utm_medium || m.utm_medium,
      "Campaña (utm_campaign)": t.utm_campaign || m.utm_campaign,
      "Término (utm_term)": t.utm_term || m.utm_term,
      "Contenido (utm_content)": t.utm_content || m.utm_content,
      gclid: m.gclid,
      fbclid: m.fbclid,
    },
    d
  );

  if (d.triggerEvent === "BOOKING_CREATED" && correo) {
    const fila = buscarFila(h, enc, "Correo", correo, (row) => {
      const tipo = row[enc["Tipo"]];
      const est = row[enc["Estatus"]];
      return tipo !== "cita" && (est === "Nuevo" || est === "Contactado" || est === "");
    });
    if (fila) escribir(h, enc, fila, { Estatus: "Cita agendada" });
  }
}

/* ---------- Hoja ---------- */

function hoja() {
  const libro = SpreadsheetApp.getActiveSpreadsheet();
  let h = libro.getSheetByName(HOJA);
  if (!h) h = libro.insertSheet(HOJA);
  if (h.getLastRow() === 0) {
    h.appendRow(COLUMNAS);
    h.setFrozenRows(1);
    h.getRange(1, 1, 1, COLUMNAS.length).setFontWeight("bold");
  }
  return h;
}

/* { "Folio": 0, "Fecha": 1, ... } según la fila 1 de la hoja. */
function encabezados(h) {
  const fila = h.getRange(1, 1, 1, h.getLastColumn()).getValues()[0];
  const mapa = {};
  fila.forEach((nombre, i) => {
    const n = String(nombre).trim();
    if (n && mapa[n] === undefined) mapa[n] = i;
  });
  return mapa;
}

function agregar(fila, original) {
  const h = hoja();
  const enc = encabezados(h);
  fila["JSON completo"] = json(original);
  const ancho = h.getLastColumn();
  const valores = new Array(ancho).fill("");
  Object.keys(fila).forEach((k) => {
    if (enc[k] !== undefined) valores[enc[k]] = limpiar(fila[k]);
  });
  h.appendRow(valores);
}

/* Última fila (número de fila de la hoja) cuyo `columna` vale `valor`. */
function buscarFila(h, enc, columna, valor, filtro) {
  const col = enc[columna];
  const n = h.getLastRow() - 1;
  if (col === undefined || n < 1) return 0;
  const datos = h.getRange(2, 1, n, h.getLastColumn()).getValues();
  const buscado = String(valor).trim().toLowerCase();
  for (let i = datos.length - 1; i >= 0; i--) {
    if (String(datos[i][col]).trim().toLowerCase() === buscado && (!filtro || filtro(datos[i]))) return i + 2;
  }
  return 0;
}

function escribir(h, enc, fila, cambios) {
  Object.keys(cambios).forEach((k) => {
    if (enc[k] !== undefined) h.getRange(fila, enc[k] + 1).setValue(limpiar(cambios[k]));
  });
}

/* ---------- Utilidades ---------- */

function fecha(iso) {
  const d = iso ? new Date(iso) : new Date();
  return isNaN(d.getTime()) ? new Date() : d;
}

function json(d) {
  return JSON.stringify(d).slice(0, 45000);
}

/* Evita que un valor como "=HYPERLINK(...)" se ejecute como fórmula. */
function limpiar(v) {
  if (v === undefined || v === null) return "";
  if (v instanceof Date || typeof v === "number" || typeof v === "boolean") return v;
  const s = String(v);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function respuesta(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

/* Para probar desde el editor: Ejecutar → probar. Agrega una fila de prueba
   (folio WC-PRUEBA) que debes borrar después. */
function probar() {
  const e = {
    parameter: { key: PropertiesService.getScriptProperties().getProperty("LEADS_KEY") },
    postData: {
      contents: JSON.stringify({
        id: "WC-PRUEBA",
        ts: new Date().toISOString(),
        kind: "diagnostico",
        califica: true,
        answers: { relacion: "nuevo", hoy: "excel", dolores: ["inventario", "pedidos"], equipo: "6-15", giro: "comercio", momento: "decidido", inversion: "150-300" },
        mapa: [{ label: "Inventario" }, { label: "Pedidos" }, { label: "Reportes", base: true }],
        contacto: { nombre: "Prueba", empresa: "Prueba SA", correo: "prueba@ejemplo.com", whatsapp: "+52 477 000 0000" },
        page: "/diagnostico",
        attribution: { utm_source: "facebook", utm_medium: "paid", utm_campaign: "prueba", fbclid: "abc" },
      }),
    },
  };
  Logger.log(doPost(e).getContent());
}
