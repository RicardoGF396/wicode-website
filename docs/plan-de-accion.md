# Plan de acción · sitio wicode (pauta 2027)

**Fecha:** 2 dic 2026 · **Base:** requerimientos de Marketing (1–9), *Auditoría del sitio wicode para pauta 2027* (Alexa, 1 dic) y *wicode · CV 2026* (portafolio).
**Meta:** que el sitio pueda recibir pauta en enero (convertir y medir) y, sobre esa base, sumar las páginas y las funciones estrella.

> El brief (secciones 8 y 9) no llegó como archivo; donde el brief mande algo distinto a lo aquí escrito, se ajusta.

---

## 0. Qué hay hoy y qué cambia

| Hoy | Después |
|---|---|
| Una sola página (`app/page.tsx`) con 12 secciones y anclas `#servicios`, `#casos`, `#como`, `#lab` | Home + páginas con URL propia (ver mapa) |
| Mockup del hero en inglés ("launch-plan", "Pricing page v4") | Pantalla wicode en español que pasa de **caos → orden** (ítem 6) |
| CTAs de agenda que llevan a un ancla | `/diagnostico` con flujo real + `/gracias` que dispara conversiones |
| Sin medición ni UTM | GTM (GA4, Google Ads, Meta, LinkedIn) + campos ocultos de origen |
| Blog de 3 tarjetas sin artículo | `/lab` con destacado, filtros y `/lab/[slug]` completo |
| Casos de ejemplo | 12 proyectos reales del CV, 3 destacados en home |
| Sin Nosotros, sin Centro de atención | `/nosotros` y `/centro-de-atencion` |
| Datos y numeración en Inter | Acento **monoespaciado "tipo IA"** (ítem 7) en etiquetas, numeración y datos |

---

## 1. Mapa del sitio (rutas)

Mezcla el mapa recomendado por la auditoría con los requerimientos de Marketing. Las páginas de pauta llevan menú reducido y un solo CTA.

| Ruta | Para qué | Quién manda tráfico | Fase |
|---|---|---|---|
| `/` | Marca y orgánico. Hero caos→orden, calculadora, servicios en filas, proceso, 3 casos, Lab, cierre | Orgánico, remarketing | 0–2 |
| `/diagnostico` | **Diagnóstico wicode** (IA) → Mapa de orden → PDF por correo → agenda cita 1. Si viene de la calculadora, llega con datos | Todos los CTAs, Google (Marca) | 1 (v1) · 3 (IA) |
| `/gracias` | Confirma cita y dispara la conversión en las 4 plataformas | Solo el formulario | 1 |
| `/servicios` | Lista de filas grandes (ítem 8) + "IA para empresas" (auditoría) | Orgánico | 2 |
| `/software-a-la-medida` · `/ia-para-empresas` | Landings de pauta: dolor, proceso, caso, formulario | Google (Servicio / Problema), LinkedIn | 2 |
| `/casos` · `/casos/[slug]` | Listado (12) y detalle: reto → del boceto al sistema → resultado → tecnologías | Vínculos a sitio, remarketing | 2 |
| `/como-trabajamos` | Las 3 citas y el alcance firmado, a detalle | Vínculos a sitio | 2 |
| `/nosotros` · `/nosotros/[persona]` | Historia, "wi = nosotros", equipo por área, perfiles con artículos | Orgánico, LinkedIn | 2 |
| `/centro-de-atencion` | Clientes actuales: WhatsApp central, formulario clasificado, horario, FAQ. "Portal de cliente" solo en menú (Fase 2) | Clientes, asistente wi | 1 (v1) · 2 |
| `/lab` · `/lab/[slug]` | Blog: destacado, filtros por categoría y autor, suscripción wicoders | LinkedIn, orgánico, newsletter | 3 |
| `/humberto` | Perfil del CEO (tesis, charlas, artículos, prensa) — la auditoría lo pide; puede vivir en `/nosotros/humberto-huacuja` | LinkedIn, prensa | 3 |
| `/calculadora` | Gancho; resultado por correo a cambio del contacto | Meta, LinkedIn | 2 |
| `/guia-5-senales` | Descarga a cambio de correo (la pieza la escribe Marketing) | Meta | 2 (si llega la guía) |
| `/membresia` | Lista de espera, **fuera de la home** mientras sea "próximamente" | Newsletter | 2 |
| `/aviso-de-privacidad` · `/terminos` | Legales (texto pendiente de Marketing; la página queda lista) | Pie, formularios | 1 |

**Menú:** Servicios · Casos · Cómo trabajamos · Nosotros · The wicode Lab · Centro de atención (con "Portal de cliente · próximamente" deshabilitado) · CTA "Agenda tu cita" → `/diagnostico`. WhatsApp Business central visible en todo el sitio (botón flotante actual + barra fija inferior en celular, como pide la auditoría).

---

## 2. Decisiones técnicas (propuesta)

- **Rutas:** Next.js App Router; la home se queda como está y cada página nueva es un `app/<ruta>/page.tsx`. Las secciones actuales se reutilizan como bloques.
- **Contenido sin CMS (por ahora):** datos tipados en `lib/` (`casos.ts`, `equipo.ts`, `faq.ts`) y artículos en **MDX** (`content/lab/*.mdx` con frontmatter: título, categoría, autor, fecha, tiempo de lectura, imagen OG). Cuando haya CMS, solo cambia la fuente.
- **Formularios y leads:** route handlers (`app/api/leads`) que validan, agregan UTM/gclid/fbclid y envían a un destino. Sin Jira activo, destino inicial: **correo + hoja de cálculo** (o CRM si Marketing define uno). Cada envío termina en `/gracias`.
- **Agenda:** Cal.com (ya está `@calcom/embed-react` en el proyecto) embebido en `/diagnostico`, en el chat de wi y en la cita 1 del proceso. Unificar "15 min" vs "30 min" con el anuncio.
- **IA (asistente wi, Diagnóstico, "Resume este artículo"):** Vercel AI SDK con **AI Gateway** y respuestas en streaming; prompts con reglas duras (nunca precios ni fechas; clientes actuales → Centro de atención; siempre ofrece WhatsApp). El Diagnóstico devuelve JSON estructurado (módulos + conexiones) que se dibuja como "Mapa de orden".
- **PDF del Mapa de orden:** generado en el servidor y enviado por correo (proveedor del Marketplace de Vercel; se decide al implementar).
- **Medición:** Google Tag Manager con GA4, conversión de Google Ads, píxel de Meta (con API de conversiones) e Insight Tag; evento `lead` en `/gracias`; banner de consentimiento mínimo. Campos ocultos UTM/gclid/fbclid persistidos en `sessionStorage`.
- **SEO/compartir:** `robots.txt`, `sitemap.xml`, canonical, Open Graph por página (imagen generada con el design system), datos estructurados (Organization, Person, Article).
- **Tipografía:** Inter para titulares y texto; **monoespaciada** (p. ej. Geist Mono / JetBrains Mono) solo como acento: numeración editorial, etiquetas tipo prompt, datos de mockups. Un componente `<Prompt>` que escribe en vivo con cursor (`> analizando tu operación…`, `✓ mapa del sistema listo`) y respeta `prefers-reduced-motion`.
- **Rendimiento:** videos de casos con poster y carga diferida (hoy ~21 MB); imágenes con `next/image` y `alt`.

---

## 2b. Diagnóstico y asistente wi · especificación UX (nota de Cocho, 2 dic)

- **Por pasos, no una sola página.** Estructura tipo Duolingo: una pregunta por pantalla, barra de progreso arriba, opciones como tarjetas grandes (y campo libre cuando aplica), botón "Continuar" y volver atrás; sin recargas. Aplica a la v1 del formulario (Sprint 1) y a la versión con IA (Sprint 3): la conversación mantiene el mismo ritmo de un paso a la vez.
- **Estilo gráfico del sitio**, no el de Duolingo: negro cálido, Inter, acento azul, mono como acento.
- **Campo de texto con estilo Beam** (libraries.dev/beam): borde con haz de luz que recorre el contorno; se usa en el campo libre del Diagnóstico y en el compositor del chat de wi.
- **Asistente wi con Voice ring** (libraries.dev/voice-ring, ya en el proyecto): el anillo va **en la parte superior** de la pantalla del Diagnóstico y del chat, con estados listening / processing / speaking según responde la IA.
- Se mantiene lo acordado: nunca precios ni fechas; clientes actuales → Centro de atención; siempre la opción de pasar con una persona por WhatsApp; al final, Mapa de orden + PDF por correo + agenda.

## 3. Fases y calendario

Fechas tomadas de la auditoría (pauta arranca en enero). Cada fase termina con una revisión en el preview.

### Sprint 0 · Ajustes rápidos y limpieza — 2 a 5 dic
- [x] Quitar el mockup "Pricing page v4" del hero (`AppMockup.tsx`); poner una pantalla wicode en español (inventario/pedidos) que luego será la base del **caos → orden**.
- [x] Una sola cifra de clientes (hoy "+100 clientes" en `Clients.tsx` y "+40 negocios" en `Opiniones.tsx`); se deja una con marca "por confirmar".
- [x] "wicode" siempre en minúscula (hoy "Wicode" en `Membresia.tsx`: título, badge y nombre de la tarjeta) y espacio en "wicode · lista de espera".
- [x] "Tres citas" se queda (son las 3 citas de venta dentro de los 5 pasos).
- [x] Segundo botón del hero: "Ver servicios" → "Calcula tu costo del desorden" (auditoría).
- [ ] Testimonios y cifras de ejemplo claramente marcados como piloto (se cambian antes de lanzar).
- [ ] Confirmar decisiones abiertas (sección 5).

### Sprint 1 · Que el sitio convierta y mida — 5 a 12 dic
- [x] `/diagnostico` **v1** (hecho 2 dic: 8 pasos, wi arriba, campos Beam, Mapa de orden, lead a `api/leads`; falta `calLink` de Cal.com): **por pasos** (ver 2b), con las 5 preguntas de la auditoría y filtro de presupuesto + calendario Cal.com + `/gracias`. Es el mismo contenedor que en el Sprint 3 se vuelve el Diagnóstico con IA.
- [x] Todos los CTAs ("Agenda tu cita", "Haz tu diagnóstico", "Cuéntanos tu caso", "Empezar con la cita 1") apuntan a `/diagnostico`.
- [x] Campos ocultos UTM/gclid/fbclid (`lib/tracking.ts`; destino: `LEADS_WEBHOOK_URL` o `.leads/leads.jsonl` en dev) en todos los formularios; `api/leads` con destino provisional.
- [x] GTM listo en código (`NEXT_PUBLIC_GTM_ID`), evento `lead` en `/gracias`, banner de consentimiento. Falta crear el contenedor y las 4 etiquetas; conversión "lead" en `/gracias`; consentimiento.
- [x] `/aviso-de-privacidad` y `/terminos` (maquetadas; texto legal lo manda Marketing).
- [x] `robots.txt`, `sitemap.xml`, canonical y Open Graph (`NEXT_PUBLIC_SITE_URL`). Falta: imagen OG y alta en Search Console.
- [~] WhatsApp central: botón flotante en todo el sitio y "Hablar con una persona" en el Diagnóstico. Falta confirmar la línea Business y la barra fija en celular. Número (`+52 477 129 8863`, falta validar que es la línea Business), botón flotante + barra fija en celular.
- [x] `/centro-de-atencion` **v1**: WhatsApp, formulario que clasifica (error / cambio se cotiza / duda), horario y tiempos de respuesta (placeholders), FAQ (alcance, cambios, bolsa de horas, soporte).
- [x] "Unirme" y "Apuntarme" guardan el correo (kind `waitlist` en `api/leads`).

### Sprint 2 · Páginas y portafolio — 12 a 19 dic
- [x] `lib/casos.ts` con los 12 proyectos del CV (ver anexo A) y `/casos` (ISSEG 4.º destacado; resto en listado) + `/casos/[slug]` con la estructura **reto → del boceto al sistema → resultado → tecnologías**, con huecos marcados "por confirmar" para reto real, resultado medible, capturas y bocetos (los irá pasando Marketing con los PMs).
- [x] Home: 3 casos destacados **YuMen, Carnicerías Chuy e IJP** (quitar "Nano Banana", no es caso de cliente).
- [x] `/servicios` como lista de filas grandes; agregar "IA para empresas"; "Sitios web" a secundario.
- [x] Landings `/software-a-la-medida` e `/ia-para-empresas` (dolor, proceso, caso, formulario corto, un solo CTA).
- [x] `/como-trabajamos` (la sección actual, a detalle).
- [x] `/nosotros` y `/nosotros/[persona]`: historia corta, "wi = nosotros", equipo por área con placeholders (fotos en diciembre: B/N, mismo fondo, tratamiento azul o tramado). Liderazgo: Humberto Huacuja (Fundador y CEO), Carolina Gamboa Aranda (COO), Juan Pablo Rocha (Director de Ventas). Perfil por persona: foto, rol, en qué es buena, qué le apasiona, artículos. **Sin vacantes.**
- [x] `/calculadora` con "Recibe tu resultado por correo" y `/membresia` fuera de la home.
- [x] Numeración editorial de secciones (`SectionHeader` ya recibe `number`; hoy no lo muestra) en mono.
- [x] Acento monoespaciado "tipo IA": Geist Mono, componente `<Prompt>` y uso en etiquetas, numeración y datos de mockups.
- [~] Prueba punta a punta: landing → formulario → `api/leads` → `/gracias` → evento `lead` probada en local. Falta con GTM y destino reales.

### Sprint 3 · Lab, IA y hero — 19 dic a 9 ene
- [x] `/lab`: artículo destacado grande, filtros por **categoría** (IA aplicada a negocios · tendencias tecnológicas · de emprendedor a empresario · casos · detrás de cámaras) y por **autor**, bloque de suscripción a los wicoders.
- [x] `/lab/[slug]` (contenido tipado en `lib/lab.ts` con cuerpo en markdown; MDX/CMS cuando haya textos finales): tiempo de lectura, autor con foto, índice, botón **"Resume este artículo con IA"**, compartir en LinkedIn, relacionados y CTA final "Te enseñamos cómo hacerlo en tu negocio" → `/diagnostico` o agenda. Suscripción a mitad y al final.
- [~] Los 3 artículos actuales escritos como borradores de muestra (marcados); los finales con URL legible (los escribe Marketing/Humberto; aquí se maqueta con uno real de muestra).
- [~] `/humberto` redirige a `/nosotros/humberto-huacuja` (bio, tesis; charlas, prensa y artículos por confirmar): bio, tesis ("Crecer sin ordenar es crecer el caos"), artículos más leídos, botón de LinkedIn, charlas 2027, contacto de prensa, datos estructurados.
- [x] **Asistente "wi"** (cápsula + panel, `api/wi` con AI SDK + AI Gateway, respaldo de reglas sin clave; convive con el botón de WhatsApp en una barra flotante): cápsula negra flotante con el isotipo azul que "respira"; estados **cerrado · abierto · escribiendo · respuesta · agenda**. Responde dudas, agenda la cita 1 dentro del chat (Cal.com embebido), manda a clientes actuales al Centro de atención y siempre ofrece pasar con una persona por WhatsApp. Sustituye o convive con el botón de WhatsApp (decisión abierta).
- [~] **Diagnóstico wicode (IA)**: el flujo por pasos ya recibe la lectura de wi en el resultado (`LecturaWi`). Falta: PDF por correo (proveedor) y conversación libre en `/diagnostico`: el visitante elige o escribe su situación ("Llevo inventario en Excel"), 3–4 preguntas cortas, y se dibuja su **Mapa de orden** (módulos conectados con líneas de circuito, estilo sitemap wicode). Lo recibe en PDF por correo y puede agendar. Nunca precios ni fechas. Desde la calculadora llega con los datos cargados.
- [x] Hero **caos → orden** (`CaosOrden`: piezas sueltas que se recogen al sistema al cargar): la imagen principal pasa del desorden (Excel, WhatsApp, notas sueltas) al sistema ordenado; empata con el isotipo que se arma. Sin sección propia ni interruptor.
- [x] Datos estructurados (Organization en layout, Person en perfiles, Article en el Lab) y calendario editorial de 2 artículos al mes (lo opera Marketing).

### Cierre · QA y lanzamiento — 9 a 12 ene
- [ ] Accesibilidad (alt, foco, contraste), rendimiento en celular (videos, Lighthouse), formularios probados, 404 y redirecciones de las anclas viejas (`#casos` → `/casos`, etc.).
- [ ] Reemplazar testimonios y cifras de ejemplo por reales; subir fotos del equipo.

---

### Para activar la IA de wi
- **Chat de wi:** por decisión de Cocho (29 dic) responde con las respuestas por defecto (`lib/wi.ts`, `REGLAS`). La IA del chat se enciende con `WI_CHAT_IA=1` cuando toque.
- AI Gateway ya responde con el OIDC del proyecto, pero la cuenta de Vercel pide **tarjeta en el dashboard** para usar el crédito (el log lo dice). Hasta entonces contesta el "wi de reglas". Modelo configurable con `WI_MODEL` (por defecto `anthropic/claude-opus-5.5`).

## 4. Pendientes de Marketing (bloquean lo marcado)

| Pendiente | Bloquea |
|---|---|
| Legales (aviso de privacidad y términos) | Publicar las páginas legales (maquetadas en Sprint 1) |
| Confirmar que +52 477 129 8863 es la línea de WhatsApp Business | Barra fija, Centro de atención, asistente wi |
| Horario de atención y tiempos de respuesta | Centro de atención, FAQ |
| Cifra real de clientes | Sprint 0 (mientras, una sola cifra "por confirmar") |
| Fotos del equipo (diciembre, B/N) | `/nosotros` y perfiles (mientras, placeholders) |
| Textos finales; reto real, resultado medible, capturas y bocetos por caso (con los PMs) | Detalle de `/casos/[slug]` (mientras, huecos marcados) |
| Testimonios y cifras reales | Antes de lanzar |
| Guía "5 señales" | `/guia-5-senales` |
| Brief secciones 8 y 9 | Ajustes finos de alcance |

---

## 5. Decisiones abiertas (confirmar antes del Sprint 1)

1. **Diagnóstico:** la auditoría pide un formulario de 5 preguntas con filtro de MXN 150 mil; Marketing pide un Diagnóstico con IA. Propuesta: **un solo flujo** en `/diagnostico` — v1 formulario (Sprint 1) que en Sprint 3 se vuelve conversación con IA, y la IA recoge los mismos datos de calificación.
2. **Destino de los leads sin Jira:** correo + hoja de cálculo, o un CRM. ¿Cuál?
3. **Duración de la cita 1:** 15 min (anuncio) o 30 min (sitio). Unificar.
4. **Cifra de clientes** que se muestra mientras llega la real.
5. **"IA para empresas" como servicio en la home** (lo pide la auditoría; Marketing no lo menciona).
6. **Asistente wi vs. botón de WhatsApp:** la cápsula de wi sustituye al botón flotante o conviven.
7. **Proveedores:** LLM vía Vercel AI Gateway y correo transaccional del Marketplace de Vercel (se eligen al implementar).

---

## Anexo A · Portafolio (del CV 2026) → datos iniciales de `/casos`

Destacados en home: **YuMen, Carnicerías Chuy, IJP**. En `/casos`: + **ISSEG**. Listado: CrossMotion, Atentik, Get Green, COMMON, Stoever, ADEMEBA, Tap Industrial, Ágape.

| Slug | Cliente | Tipo (CV) | Del boceto al sistema (qué se construyó) | Reto / Resultado |
|---|---|---|---|---|
| `yumen` | YuMen | Sistema web y app móvil | Sistema principal (navegador y tablet): roles y usuarios, clientes, proveedores, productos, folios y etiquetas, camiones, compras, ventas, pagos, envíos, stock, devoluciones, reportes de calidad, rutas, carga por escaneo, cuentas por cobrar. App de repartidores: destinos en orden de entrega, productos por punto, registro de cada entrega | por confirmar |
| `carnicerias-chuy` | Carnicerías Chuy | 3 sistemas · Operación | (1) Rastros: inventarios, pedidos y flujo de mercancía. (2) Delivery: rutas a sucursales, cantidades enviadas, intercambios. (3) Dashboard administrativo: roles, usuarios y ubicaciones | por confirmar |
| `ijp` | IJP | Sistema de gestión · Logística | Clientes y proveedores, empleados, camiones y rutas, cuentas por cobrar y por pagar; dashboard en tiempo real de la programación del transporte a la facturación | por confirmar |
| `isseg` | ISSEG | Tienda en línea · Web y app | Tienda de Farmacias ISSEG en web y app: ofertas y destacados, filtro por categoría, beneficios, atención al cliente, farmacia más cercana, plan de lealtad | por confirmar |
| `crossmotion` | CrossMotion | Sistema de gestión · Transporte | Módulos: operación, analíticas de budget, dashboards y reportes, nómina y perfiles, testing, registros, comisiones y reportes comerciales; configuración por equipo | por confirmar |
| `atentik` | Atentik | Sistema de gestión · Inversiones | Ingresos y egresos acumulados, reportes de ventas, cierre de mantenimiento, vencimiento de contratos, mapa de ocupación y estatus por departamento | por confirmar |
| `get-green` | Get Green | Sitio web | Sitio de calentadores solares y estufas ecológicas: marca, productos y contacto | por confirmar |
| `common` | COMMON | Sitio web · Reservas | Common Cycling: compra de créditos, reserva de clases, paquetes personalizados | por confirmar |
| `stoever` | Stoever | Sistema de gestión · Bioquímicos | Clientes y proveedores, requisiciones y control de materia prima; trazabilidad de cada insumo | por confirmar |
| `ademeba` | ADEMEBA | Sitio web · Deporte | Asociación de básquetbol de Guanajuato: inscripción a torneos y capacitaciones, membresías, tienda, contacto | por confirmar |
| `tap-industrial` | Tap Industrial | Sitio web | Líneas de negocio: contratista general, packaging store, paquete express y construcción | por confirmar |
| `agape` | Ágape | Sistema de gestión · Seguros | Movimientos financieros, ingresos, ventas de seguros y caja chica; empleados y eventos, históricos de impuestos, proyecciones | por confirmar |

**Tecnologías (catálogo del CV, para etiquetar cada caso):** SQL Server, Firebase, MongoDB, PostgreSQL, MySQL · AWS, Azure, Oracle, Google Cloud · Angular, React, Flutter · TypeScript, JavaScript, C#, Python, Dart · Next.js, Astro, Tailwind, WordPress, Shopify, Webflow · Python, Vertex AI, Agent Builder, LLM, TensorFlow. Qué usó cada proyecto: por confirmar con los PMs.

## Anexo B · Equipo (datos iniciales de `/nosotros`)

- **Humberto Huacuja** — Fundador y CEO · autor principal del Lab
- **Carolina Gamboa Aranda** — COO
- **Juan Pablo Rocha** — Director de Ventas
- Resto del equipo por área: por confirmar. Razón social: Desarrolladora JHJ, S.A.P.I. de C.V. · León, Gto. · wicode.com.mx · admin@wicode.com.mx
