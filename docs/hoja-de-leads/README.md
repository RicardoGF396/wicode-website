# Hoja de leads (Google Sheets + Apps Script)

Los leads del sitio y las citas de Cal.com caen en la hoja
**Wicode - Website Leads 2027** (pestaña `Leads`), una fila por lead, con su
origen (UTM, gclid, fbclid).

La hoja ya tiene formato: encabezado fijo, filtros, listas de `Tipo`, `Estatus`
y `Califica`, y colores por estatus. La fila 2 (`WC-261229-PRUE`, en amarillo)
es de prueba: bórrala cuando llegue el primer lead real.

## 1. Instalar el script en la hoja

1. Abre la hoja → **Extensiones → Apps Script**.
2. Borra lo que haya en `Código.gs` y pega el contenido de [`Code.gs`](./Code.gs). Guarda (⌘S).
3. **Configuración del proyecto (⚙️) → Propiedades de la secuencia de comandos →
   Agregar propiedad**: nombre `LEADS_KEY`, valor una cadena larga al azar
   (por ejemplo, la salida de `openssl rand -hex 24`). Es la llave que evita que
   cualquiera escriba en la hoja. **Sin ella el script rechaza todo.**
4. Vuelve al editor, elige la función `probar` arriba y dale **Ejecutar**. Acepta
   los permisos (Google avisa "app no verificada": *Configuración avanzada → Ir a…*;
   es tu propio script). Debe aparecer una fila `WC-PRUEBA` en `Leads`. Bórrala.

## 2. Publicarlo como aplicación web

1. **Implementar → Nueva implementación → ⚙️ Tipo: Aplicación web.**
2. Ejecutar como: **Yo**. Quién tiene acceso: **Cualquier usuario**.
3. **Implementar** y copia la URL que termina en `/exec`.

La URL de webhook es esa URL más la llave:

```
https://script.google.com/macros/s/XXXX/exec?key=<LEADS_KEY>
```

> Si cambias el código, publica una **nueva versión** en *Implementar → Gestionar
> implementaciones → ✏️ Editar → Versión: nueva*, o el cambio no se aplica.

## 3. Conectar el sitio

En Vercel (proyecto `wicode-website`, Production y Preview):

```
LEADS_WEBHOOK_URL = https://script.google.com/macros/s/XXXX/exec?key=<LEADS_KEY>
```

Vuelve a desplegar. Cada envío de `/api/leads` (diagnóstico, contacto, soporte,
calculadora, wicoders, membresía) agrega una fila. Si la llave está mal, el
formulario muestra error y el log de Vercel dice `webhook rechazó: key`.

## 4. Conectar Cal.com

En Cal.com → **Settings → Developer → Webhooks → New**:

- Subscriber URL: la misma URL de webhook (con `?key=`).
- Eventos: `Booking Created`, `Booking Rescheduled`, `Booking Cancelled`.

Cada cita nueva agrega una fila `Tipo = cita` con su día y hora, el link de
Meet y el de la reserva. El lead del sitio con el mismo correo (si estaba en
`Nuevo` o `Contactado`) pasa a `Cita agendada` y recibe esos mismos datos.
Reagendar o cancelar actualiza las dos filas, no crea otra.

## Columnas

El script llena las columnas por el **nombre del encabezado**: puedes moverlas
o agregar otras sin romperlo. No toca `Responsable` ni `Notas`.

| Columna | Qué trae |
| --- | --- |
| Folio | `WC-AAMMDD-XXXX` (el que ve el cliente) o el uid de la cita |
| Fecha | Cuándo llegó, hora de CDMX |
| Tipo | diagnostico · contacto · cita · soporte · waitlist |
| Estatus | Empieza en `Nuevo`; lo mueve el equipo |
| Nombre, Empresa, Correo, WhatsApp | Contacto |
| Califica | Solo diagnóstico: `No` si marcó menos de $150 mil |
| Resumen | Las respuestas en una línea (diagnóstico, caos, soporte, lista, calculadora, cita) |
| Cita | Día y hora de la llamada (CDMX) |
| Link de la llamada | Liga de Google Meet para entrar directo |
| Reserva (Cal.com) | Página de la reserva en Cal.com, para reagendar o cancelar |
| Página | Dónde envió el formulario |
| utm_*, gclid, fbclid, Landing, Referrer | Origen del visitante |
| Responsable, Notas | Para el equipo |
| JSON completo | El envío entero, por si falta algún dato |

## Por verificar al conectar

- Que los `utm_*`, `gclid` y `fbclid` de las citas lleguen desde Cal.com (el sitio
  los manda al abrir el calendario; Cal.com los guarda en el seguimiento y la
  metadata de la reserva). Si alguna columna llega vacía, revisa el `JSON completo`
  de esa fila para ver dónde los puso Cal.com y ajusta `guardarCita` en `Code.gs`.
