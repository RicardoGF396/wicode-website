import { siteUrl } from "@/lib/site";

/* Correos automáticos del sitio, vía SendGrid (API v3, sin SDK).
     SENDGRID_API_KEY   llave con permiso "Mail Send"
     SENDGRID_FROM      opcional: remitente verificado (por defecto soporte@wicode.com.mx)
     SENDGRID_FROM_NAME opcional: nombre del remitente (por defecto "wicode")
     CORREO_EQUIPO      opcional: a quién llegan las respuestas de los clientes y
                        los avisos de leads, separados por coma (por defecto
                        soporte@wicode.com.mx y ricardo.gonzalez@wicode.com.mx)
   Sin SENDGRID_API_KEY no manda nada. El remitente tiene que estar verificado
   en SendGrid (Sender Authentication). */

const FROM = () => process.env.SENDGRID_FROM ?? "soporte@wicode.com.mx";
const FROM_NAME = () => process.env.SENDGRID_FROM_NAME ?? "wicode";

export const equipo = () =>
  (process.env.CORREO_EQUIPO ?? "soporte@wicode.com.mx,ricardo.gonzalez@wicode.com.mx")
    .split(",")
    .map((e) => e.trim())
    .filter(Boolean);

type Correo = {
  para: string | string[];
  asunto: string;
  html: string;
  texto: string;
  categoria: string;
  /** A quién va la respuesta. Por defecto, al equipo (CORREO_EQUIPO). */
  responderA?: string[];
};

export async function enviarCorreo(c: Correo): Promise<"correo:ok" | "correo:sin-config"> {
  const key = process.env.SENDGRID_API_KEY;
  if (!key) return "correo:sin-config";
  const res = await fetch("https://api.sendgrid.com/v3/mail/send", {
    method: "POST",
    headers: { authorization: `Bearer ${key}`, "content-type": "application/json" },
    body: JSON.stringify({
      personalizations: [{ to: (Array.isArray(c.para) ? c.para : [c.para]).map((email) => ({ email })) }],
      from: { email: FROM(), name: FROM_NAME() },
      /* si el cliente contesta, le llega a todo el equipo */
      reply_to_list: (c.responderA ?? equipo()).map((email) => ({ email })),
      subject: c.asunto,
      content: [
        { type: "text/plain", value: c.texto },
        { type: "text/html", value: c.html },
      ],
      categories: [c.categoria],
      /* enlaces limpios: sin redirección de SendGrid (el dominio aún no está autenticado) */
      tracking_settings: { click_tracking: { enable: false, enable_text: false }, open_tracking: { enable: false } },
    }),
  });
  if (!res.ok) throw new Error(`sendgrid ${res.status}: ${(await res.text()).slice(0, 300)}`);
  return "correo:ok";
}

/* ---- Resultado de la calculadora ----
   Misma fórmula que components/Calculadora.tsx: personas × horas a la semana ×
   semanas del horizonte × costo por hora. Se recalcula aquí con los valores
   acotados a los mismos rangos de la calculadora. */

const PRESETS: Record<string, string> = {
  taller: "Taller",
  distribuidora: "Distribuidora",
  despacho: "Despacho",
  comercio: "Comercio",
  custom: "Personalizado",
};

const HORIZONTES = [
  { label: "A la semana", weeks: 1 },
  { label: "Al mes", weeks: 52 / 12 },
  { label: "Al trimestre", weeks: 13 },
  { label: "Al año", weeks: 52 },
  { label: "En 3 años, si nada cambia", weeks: 156 },
];

const fmt = (n: number) => Math.round(n).toLocaleString("es-MX");
const acotar = (v: unknown, min: number, max: number, def: number) => {
  const n = Number(v);
  return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : def;
};

export type ValoresCalculadora = { preset?: unknown; personas?: unknown; horas?: unknown; costo?: unknown };

export function correoCalculadora(v: ValoresCalculadora) {
  const personas = Math.round(acotar(v.personas, 1, 150, 12));
  const horas = acotar(v.horas, 0.5, 20, 5);
  const costo = Math.round(acotar(v.costo, 50, 1500, 150));
  const preset = typeof v.preset === "string" && v.preset in PRESETS ? v.preset : "custom";
  const semanal = personas * horas;
  const anual = semanal * 52 * costo;

  const q = `preset=${preset}&personas=${personas}&horas=${horas}&costo=${costo}`;
  const utm = "utm_source=correo&utm_medium=email&utm_campaign=calculadora";
  const urlDiagnostico = `${siteUrl}/diagnostico?origen=calc&${q}&${utm}`;
  const urlCalculadora = `${siteUrl}/calculadora?${q}&${utm}`;
  const formula = `${personas} personas × ${horas} h a la semana × $${fmt(costo)} por hora`;

  const asunto = `Tu resultado: $${fmt(anual)} al año en desorden`;

  const texto = [
    "Tu resultado de la calculadora de wicode",
    "",
    `$${fmt(anual)} al año`,
    `≈ ${fmt(semanal * 52)} horas perdidas al año · tu equipo`,
    "",
    ...HORIZONTES.map((h) => `${h.label}: $${fmt(semanal * h.weeks * costo)} (${fmt(semanal * h.weeks)} h)`),
    "",
    `Fórmula: ${formula} × semanas del horizonte. Tipo de negocio: ${PRESETS[preset]}.`,
    "Solo usamos los datos que tú metiste; no prometemos ahorros ni porcentajes.",
    "",
    "¿Por dónde empezar a ordenarlo? Haz tu diagnóstico (sin costo):",
    urlDiagnostico,
    "",
    "Ver o ajustar tu cálculo:",
    urlCalculadora,
    "",
    "—",
    "wicode · Desarrolladora JHJ, S.A.P.I. de C.V. · León, Gto.",
    "Recibes este correo porque pediste tu resultado en wicode.com.mx.",
    `Aviso de privacidad: ${siteUrl}/aviso-de-privacidad`,
  ].join("\n");

  const filas = HORIZONTES.map(
    (h, i) => `
      <tr>
        <td style="padding:12px 0;border-top:1px solid #23231f;color:${i === 3 ? "#f6f5f2" : "#a8a69f"};font-size:15px;">${h.label}</td>
        <td align="right" style="padding:12px 0;border-top:1px solid #23231f;color:${i === 3 ? "#f6f5f2" : "#a8a69f"};font-size:15px;white-space:nowrap;">
          <strong style="font-weight:${i === 3 ? 600 : 500};">$${fmt(semanal * h.weeks * costo)}</strong>
          <span style="color:#6f6d66;font-size:13px;"> · ${fmt(semanal * h.weeks)} h</span>
        </td>
      </tr>`,
  ).join("");

  const html = `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="dark light">
<title>${asunto}</title>
</head>
<body style="margin:0;padding:0;background:#0a0a09;">
<div style="display:none;max-height:0;overflow:hidden;">≈ ${fmt(semanal * 52)} horas perdidas al año. Así se calculó y por dónde empezar.</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#0a0a09" style="background:#0a0a09;">
  <tr><td align="center" style="padding:32px 16px;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
      <tr><td style="padding:0 4px 24px;font-size:22px;font-weight:700;letter-spacing:-0.5px;color:#f6f5f2;">wicode</td></tr>
      <tr><td bgcolor="#121211" style="background:#121211;border:1px solid #23231f;border-radius:24px;padding:32px 28px;">
        <p style="margin:0;font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#5c9dff;">Tu resultado</p>
        <p style="margin:14px 0 0;font-size:15px;color:#a8a69f;">Lo que le cuesta el desorden a tu negocio</p>
        <p style="margin:6px 0 0;font-size:44px;line-height:1.05;font-weight:600;letter-spacing:-1.5px;color:#f6f5f2;">$${fmt(anual)} <span style="font-size:20px;font-weight:500;color:#a8a69f;letter-spacing:0;">al año</span></p>
        <p style="margin:10px 0 0;font-size:15px;color:#a8a69f;">≈ ${fmt(semanal * 52)} horas perdidas al año · tu equipo</p>

        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:28px;">${filas}
        </table>

        <p style="margin:24px 0 0;font-size:13px;line-height:1.6;color:#6f6d66;">
          Fórmula: ${formula} × semanas del horizonte. Tipo de negocio: ${PRESETS[preset]}.
          Solo usamos los datos que tú metiste; no prometemos ahorros ni porcentajes.
        </p>

        <table role="presentation" cellpadding="0" cellspacing="0" style="margin-top:28px;"><tr>
          <td bgcolor="#f6f5f2" style="background:#f6f5f2;border-radius:999px;">
            <a href="${urlDiagnostico}" style="display:inline-block;padding:14px 24px;font-size:15px;font-weight:600;color:#0a0a09;text-decoration:none;">Haz tu diagnóstico sin costo →</a>
          </td>
        </tr></table>
        <p style="margin:14px 0 0;font-size:14px;color:#a8a69f;">
          Te decimos por dónde empezar a ordenarlo y qué no hace falta construir.
          <br><a href="${urlCalculadora}" style="color:#5c9dff;text-decoration:underline;">Ver o ajustar tu cálculo</a>
        </p>
      </td></tr>
      <tr><td style="padding:24px 4px 0;font-size:12px;line-height:1.6;color:#6f6d66;">
        wicode · Desarrolladora JHJ, S.A.P.I. de C.V. · León, Gto.<br>
        Recibes este correo porque pediste tu resultado en wicode.com.mx.
        <a href="${siteUrl}/aviso-de-privacidad" style="color:#6f6d66;text-decoration:underline;">Aviso de privacidad</a>
      </td></tr>
    </table>
  </td></tr>
</table>
</body>
</html>`;

  return { asunto, texto, html };
}

/* ---- Aviso al equipo: cada cliente que pregunta (diagnóstico, contacto,
   Centro de atención) llega a CORREO_EQUIPO. Al responder, la respuesta va
   directo al correo del cliente. ---- */

const esc = (v: unknown) =>
  String(v ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const TITULO: Record<string, string> = {
  diagnostico: "Diagnóstico completado",
  contacto: "Contacto",
  soporte: "Centro de atención",
};

type LeadAviso = {
  id: string;
  kind: string;
  contacto?: { nombre?: unknown; empresa?: unknown; correo?: unknown; whatsapp?: unknown };
  [k: string]: unknown;
};

export function avisoEquipo(lead: LeadAviso) {
  const c = lead.contacto ?? {};
  const attr = (lead.attribution ?? {}) as Record<string, unknown>;
  const titulo = TITULO[lead.kind] ?? lead.kind;
  const quien = [c.nombre, c.empresa].filter(Boolean).map(String).join(" · ") || String(c.correo ?? "");

  const filas: [string, unknown][] = [
    ["Folio", lead.id],
    ["Nombre", c.nombre],
    ["Empresa", c.empresa],
    ["Correo", c.correo],
    ["WhatsApp", c.whatsapp],
    ["Tipo", lead.tipo],
    ["Sistema", lead.sistema],
    ["Mensaje", lead.caos ?? lead.detalle],
    ["Califica", lead.califica === undefined ? undefined : lead.califica ? "sí" : "no"],
    ["Mapa", Array.isArray(lead.mapa) ? lead.mapa.join(", ") : undefined],
    ["Landing", lead.landing],
    ["Página", lead.page],
    ["Origen", [attr.utm_source, attr.utm_medium, attr.utm_campaign].filter(Boolean).join(" / ") || attr.referrer],
  ];
  const respuestas =
    lead.answers && typeof lead.answers === "object"
      ? Object.entries(lead.answers as Record<string, unknown>).map(
          ([k, v]) => [k, Array.isArray(v) ? v.join(", ") : v] as [string, unknown],
        )
      : [];
  const visibles = filas.filter(([, v]) => v !== undefined && v !== null && String(v).trim() !== "");

  const asunto = `${titulo} · ${quien}`.slice(0, 150);
  const texto = [
    `${titulo} desde wicode.com.mx`,
    "",
    ...visibles.map(([k, v]) => `${k}: ${String(v)}`),
    ...(respuestas.length ? ["", "Respuestas del diagnóstico:", ...respuestas.map(([k, v]) => `${k}: ${String(v)}`)] : []),
    "",
    "Responde este correo para contestarle directo al cliente.",
  ].join("\n");

  const tr = ([k, v]: [string, unknown]) =>
    `<tr><td style="padding:6px 12px 6px 0;color:#6f6d66;vertical-align:top;white-space:nowrap;">${esc(k)}</td><td style="padding:6px 0;color:#1a1a18;white-space:pre-wrap;">${esc(v)}</td></tr>`;
  const html = `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"></head>
<body style="margin:0;padding:24px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:14px;background:#ffffff;">
<p style="margin:0 0 16px;font-size:18px;font-weight:600;color:#1a1a18;">${esc(titulo)} desde wicode.com.mx</p>
<table cellpadding="0" cellspacing="0">${visibles.map(tr).join("")}</table>
${respuestas.length ? `<p style="margin:20px 0 8px;font-weight:600;color:#1a1a18;">Respuestas del diagnóstico</p><table cellpadding="0" cellspacing="0">${respuestas.map(tr).join("")}</table>` : ""}
<p style="margin:20px 0 0;color:#6f6d66;">Responde este correo para contestarle directo al cliente.</p>
</body></html>`;

  return { asunto, texto, html };
}
