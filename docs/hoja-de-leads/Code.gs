/**
 * wicode · Hoja de leads (Google Apps Script)
 *
 * Recibe por POST los leads del sitio (/api/leads → LEADS_WEBHOOK_URL) y las
 * citas de Cal.com (webhook BOOKING_CREATED / RESCHEDULED / CANCELLED) y
 * agrega una fila por cada uno en la pestaña "Leads", con su origen
 * (UTM, gclid, fbclid) para saber qué anuncio trajo cada lead.
 *
 * Instalación: ver README.md en esta misma carpeta.
 */

const HOJA = "Leads";

const COLUMNAS = [
  "fecha",
  "id",
  "origen",
  "lista",
  "estado",
  "nombre",
  "empresa",
  "correo",
  "whatsapp",
  "califica",
  "cita_inicio",
  "pagina",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "gclid",
  "fbclid",
  "landing",
  "referrer",
  "json",
];

function doPost(e) {
  // Llave compartida: la URL del webhook termina en ?key=<LEADS_KEY>
  const key = PropertiesService.getScriptProperties().getProperty("LEADS_KEY");
  if (key && (!e || !e.parameter || e.parameter.key !== key)) {
    return respuesta({ ok: false, error: "key" });
  }

  let data;
  try {
    data = JSON.parse(e.postData.contents);
  } catch (err) {
    return respuesta({ ok: false, error: "json" });
  }

  const fila = data && data.triggerEvent ? filaCal(data) : filaSitio(data || {});
  fila.json = JSON.stringify(data).slice(0, 45000);

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    hoja().appendRow(COLUMNAS.map((c) => limpiar(fila[c])));
  } finally {
    lock.releaseLock();
  }
  return respuesta({ ok: true });
}

/* Lead del sitio: diagnóstico, calculadora, wicoders, contacto, soporte. */
function filaSitio(d) {
  const c = d.contacto || {};
  const a = d.attribution || {};
  return {
    fecha: d.ts || new Date().toISOString(),
    id: d.id,
    origen: d.kind,
    lista: d.list,
    estado: "nuevo",
    nombre: c.nombre,
    empresa: c.empresa,
    correo: c.correo,
    whatsapp: c.whatsapp,
    califica: d.califica === undefined ? "" : d.califica ? "sí" : "no",
    pagina: d.page,
    utm_source: a.utm_source,
    utm_medium: a.utm_medium,
    utm_campaign: a.utm_campaign,
    utm_term: a.utm_term,
    utm_content: a.utm_content,
    gclid: a.gclid,
    fbclid: a.fbclid,
    landing: a.landing,
    referrer: a.referrer,
  };
}

/* Cita de Cal.com. Los utm_* vienen del seguimiento de la reserva y
   gclid/fbclid de su metadata (el sitio los manda al abrir el calendario). */
function filaCal(d) {
  const p = d.payload || {};
  const asistente = (p.attendees && p.attendees[0]) || {};
  const r = p.responses || {};
  const valor = (k) => (r[k] && (r[k].value !== undefined ? r[k].value : r[k])) || "";
  const t = p.tracking || {};
  const m = p.metadata || {};
  const estados = {
    BOOKING_CREATED: "cita agendada",
    BOOKING_RESCHEDULED: "cita reagendada",
    BOOKING_CANCELLED: "cita cancelada",
  };
  return {
    fecha: d.createdAt || new Date().toISOString(),
    id: p.uid || p.bookingId,
    origen: "cita",
    lista: p.title || p.type,
    estado: estados[d.triggerEvent] || d.triggerEvent,
    nombre: asistente.name || valor("name"),
    correo: asistente.email || valor("email"),
    whatsapp: valor("attendeePhoneNumber") || valor("phone") || asistente.phoneNumber,
    cita_inicio: p.startTime,
    utm_source: t.utm_source || m.utm_source,
    utm_medium: t.utm_medium || m.utm_medium,
    utm_campaign: t.utm_campaign || m.utm_campaign,
    utm_term: t.utm_term || m.utm_term,
    utm_content: t.utm_content || m.utm_content,
    gclid: m.gclid,
    fbclid: m.fbclid,
  };
}

function hoja() {
  const libro = SpreadsheetApp.getActiveSpreadsheet();
  let h = libro.getSheetByName(HOJA);
  if (!h) {
    h = libro.insertSheet(HOJA);
  }
  if (h.getLastRow() === 0) {
    h.appendRow(COLUMNAS);
    h.setFrozenRows(1);
    h.getRange(1, 1, 1, COLUMNAS.length).setFontWeight("bold");
  }
  return h;
}

/* Evita que un valor como "=HYPERLINK(...)" se ejecute como fórmula. */
function limpiar(v) {
  if (v === undefined || v === null) return "";
  const s = String(v);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function respuesta(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

/* Para probar desde el editor: Ejecutar → probar. Agrega una fila de prueba. */
function probar() {
  const e = {
    parameter: { key: PropertiesService.getScriptProperties().getProperty("LEADS_KEY") },
    postData: {
      contents: JSON.stringify({
        id: "WC-PRUEBA",
        ts: new Date().toISOString(),
        kind: "diagnostico",
        califica: true,
        contacto: { nombre: "Prueba", empresa: "Prueba SA", correo: "prueba@example.com", whatsapp: "4770000000" },
        page: "/diagnostico",
        attribution: { utm_source: "facebook", utm_medium: "paid", utm_campaign: "prueba", fbclid: "abc" },
      }),
    },
  };
  Logger.log(doPost(e).getContent());
}
