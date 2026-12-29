# Hoja de leads (Google Sheets + Apps Script)

Los leads del sitio y las citas de Cal.com caen en una hoja de Google en el
Drive de wicode, una fila por lead, con su origen (UTM, gclid, fbclid).

## 1. Instalar el script en la hoja

1. Abre la hoja que comparte Marketing → **Extensiones → Apps Script**.
2. Borra lo que haya en `Código.gs` y pega el contenido de [`Code.gs`](./Code.gs). Guarda.
3. **Configuración del proyecto (⚙️) → Propiedades de la secuencia de comandos →**
   agrega `LEADS_KEY` con una cadena larga al azar (por ejemplo, la salida de
   `openssl rand -hex 24`). Es la llave que evita que cualquiera escriba en la hoja.
4. Opcional: en el editor, elige la función `probar` y dale **Ejecutar**. Acepta
   los permisos; debe aparecer una fila "WC-PRUEBA" en la pestaña `Leads`. Bórrala después.

## 2. Publicarlo como aplicación web

1. **Implementar → Nueva implementación → Tipo: Aplicación web.**
2. Ejecutar como: **Yo** (la cuenta de wicode). Quién tiene acceso: **Cualquier usuario**.
3. Copia la URL que termina en `/exec`.

La URL de webhook es esa URL más la llave:

```
https://script.google.com/macros/s/XXXX/exec?key=<LEADS_KEY>
```

> Si cambias el código, publica una **nueva versión** en *Implementar → Gestionar
> implementaciones → Editar*, o el cambio no se aplica.

## 3. Conectar el sitio

En Vercel (proyecto `wicode-website`, Production):

```
LEADS_WEBHOOK_URL = https://script.google.com/macros/s/XXXX/exec?key=<LEADS_KEY>
```

Vuelve a desplegar. Cada envío de `/api/leads` (diagnóstico, calculadora,
wicoders, contacto, soporte) agrega una fila.

## 4. Conectar Cal.com

En Cal.com → **Settings → Developer → Webhooks → New**:

- Subscriber URL: la misma URL de webhook (con `?key=`).
- Eventos: `Booking Created`, `Booking Rescheduled`, `Booking Cancelled`.

Cada cita agrega una fila con `origen = cita` y su estado.

## Columnas

`fecha, id, origen, lista, estado, nombre, empresa, correo, whatsapp, califica,
cita_inicio, pagina, utm_source, utm_medium, utm_campaign, utm_term, utm_content,
gclid, fbclid, landing, referrer, json`

`json` guarda el envío completo, por si hace falta algún dato que no tiene columna.

## Por verificar al conectar

- Que los `utm_*`, `gclid` y `fbclid` de las citas lleguen desde Cal.com (el sitio
  los manda al abrir el calendario; Cal.com los guarda en el seguimiento y la
  metadata de la reserva). Si alguna columna llega vacía, revisa la columna `json`
  de esa fila para ver dónde los puso Cal.com y ajusta `filaCal` en `Code.gs`.
