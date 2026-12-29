# Eventos del sitio → GTM, Meta y GA4

Todos los eventos se empujan al `dataLayer` con `track()` (`lib/tracking.ts`).
En GTM, cada uno es un activador de **Evento personalizado** con el nombre de la
primera columna. Las etiquetas de Meta (Pixel + API de conversiones) y de GA4 /
Google Ads usan la equivalencia de la tabla (definida por Marketing).

## Eventos de conversión y remarketing

| Evento en `dataLayer` | Cuándo se dispara | Datos que lleva | Dónde está en el código | Meta | GA4 / Google Ads |
|---|---|---|---|---|---|
| `cita_agendada` | Al confirmar horario en Cal.com: el sitio lleva a `/gracias?c=1&cita=1` y ahí se dispara (una vez por visita) | `page` | `components/GraciasContent.tsx` (redirección desde `Diagnostico.tsx` y `AgendaCTA.tsx`) | `Schedule` (**conversión principal**) | `generate_lead` + conversión de Ads |
| `diagnostico_completo` | Al terminar el diagnóstico de wi y dejar datos | `califica`, `modulos` | `components/Diagnostico.tsx` | `Lead` | `generate_lead` |
| `lead` | Al llegar a `/gracias` (una vez por visita) | `califica`, `cita`, `page` | `components/GraciasContent.tsx` | — (usar los de arriba) | — |
| `calculadora_usada` | La primera vez que se mueve un valor o el giro de la calculadora | `page` | `components/Calculadora.tsx` | Personalizado `Calculadora` | `calculadora_usada` |
| `resultado_compartido` | Al tocar "Compartir resultado" (`via: imagen`) o pedir el resultado por correo en `/calculadora` (`via: correo`) | `via`, `page` | `components/Calculadora.tsx`, `components/CalcEmailForm.tsx` | `Lead` | `share` / `generate_lead` |
| `click_whatsapp` | Clic en cualquier enlace a `wa.me` (barra flotante, cierre, wi, diagnóstico) | `page` | `components/TrackingCapture.tsx` (escucha global) | `Contact` | `click_whatsapp` |
| `sign_up` | Al enviar el correo en "Unirme" (wicoders) o en la lista de la membresía | `list` (`wicoders` / `membresia`), `page` | `components/forms.tsx` (`WaitlistForm`) | `CompleteRegistration` | `sign_up` |
| `view_content` | Al abrir `/casos/[cliente]` o `/servicios` | `tipo` (`caso` / `servicio`), `slug` | `components/TrackingCapture.tsx` | `ViewContent` | `page_view` (automático) |

## Eventos de apoyo (embudo y uso)

No son conversiones; sirven para ver en qué paso se cae la gente.

| Evento | Cuándo | Datos | Dónde |
|---|---|---|---|
| `diagnostico_inicio` | Al abrir el diagnóstico | `origen` (p. ej. `calc`, `directo`) | `components/Diagnostico.tsx` |
| `diagnostico_paso` | Al avanzar cada pregunta | `paso` | `components/Diagnostico.tsx` |
| `diagnostico_agendar` | Al tocar "Agendar" en el resultado del diagnóstico | `via` (`cal` / `manual`) | `components/Diagnostico.tsx` |
| `wi_mensaje` | Cada mensaje que se le manda a wi | `page` | `components/Wi.tsx` |
| `lab_resumen_ia` | Al pedir el resumen con IA de un artículo del Lab | `slug` | `components/ResumenIA.tsx` |
| `consent_update` | Al elegir en el banner de cookies | `consent` (`all` / `necessary`) | `components/Consent.tsx` |

## API de conversiones de Meta (servidor)

Además del Pixel, el servidor manda a Meta las conversiones principales
(`lib/metaCapi.ts`), con el **mismo `event_id`** que va en el `dataLayer`.
En GTM, la etiqueta del Pixel debe usar la variable de capa de datos
`event_id` como **Event ID** para que Meta deduplique.

| Conversión | Evento Meta | Se manda desde |
|---|---|---|
| Cita agendada | `Schedule` | `/api/conversion` (lo llama `/gracias?cita=1`) |
| Diagnóstico completado / formulario de contacto | `Lead` | `/api/leads` |
| Resultado de la calculadora por correo | `Lead` | `/api/leads` |
| Suscripción a wicoders o membresía | `CompleteRegistration` | `/api/leads` |

Variables de entorno (Vercel, Production): `META_PIXEL_ID`, `META_CAPI_TOKEN`;
opcionales `META_TEST_EVENT_CODE` (para ver los eventos en "Probar eventos" del
Administrador de eventos) y `META_GRAPH_VERSION` (por defecto `v23.0`).
Sin `META_PIXEL_ID` o `META_CAPI_TOKEN` no se manda nada. Solo se mandan
eventos de visitantes que aceptaron la medición en el banner. Correo, teléfono
y nombre van cifrados con SHA-256; también van `_fbp`, `_fbc` (o el `fbclid`
de la primera visita), IP y navegador.

## Origen del lead (UTM y click ids)

Se guardan al llegar al sitio, en `sessionStorage` (`lib/tracking.ts`,
montado en `components/TrackingCapture.tsx`): `utm_source`, `utm_medium`,
`utm_campaign`, `utm_term`, `utm_content`, `gclid`, `gbraid`, `wbraid`,
`fbclid`, `li_fat_id`, `msclkid`, más `landing`, `referrer` y `first_seen`.

Viajan:

- en cada formulario (diagnóstico, calculadora, wicoders, soporte, landings),
  dentro de `attribution`, hacia `/api/leads` → `LEADS_WEBHOOK_URL` (la hoja de
  leads; instalación en `docs/hoja-de-leads/README.md`);
- en la cita de Cal.com: los `utm_*` como parámetros de la reserva y `gclid` /
  `fbclid` como `metadata` (`calConfig()` en `lib/tracking.ts`). **Por verificar**
  cuando se conecte Cal.com: que lleguen a la hoja vía el webhook de Cal.com.

## Consentimiento

- GTM solo se carga si existe `NEXT_PUBLIC_GTM_ID` (`components/Analytics.tsx`).
- El modo de consentimiento de Google arranca en `denied` y el banner
  (`components/Consent.tsx`) lo actualiza con "Aceptar". El banner solo aparece
  cuando hay GTM configurado.
