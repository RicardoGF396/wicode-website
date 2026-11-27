# Videos de Casos

Coloca aquí los videos verticales (formato TikTok/Reel, 9:16) de la sección
"Casos" de la landing.

## Archivos esperados

| Archivo              | Caso / referencia TikTok                                            |
| -------------------- | ------------------------------------------------------------------- |
| `caso-01.mp4`        | https://www.tiktok.com/@wicode_mx/video/7578934389304757515         |
| `caso-02.mp4`        | https://www.tiktok.com/@wicode_mx/video/7578927864536386827         |
| `caso-03.mp4`        | https://www.tiktok.com/@wicode_mx/video/7574889962827451659         |

(Opcional) Agrega un póster del primer frame con el mismo nombre en `.jpg`
(`caso-01.jpg`, etc.) para que se vea una imagen antes de reproducir.

## Cómo cambiar el título, la categoría o agregar/quitar videos

Edita el arreglo `VIDEOS` en `components/Casos.tsx`. Cada entrada tiene
`title`, `categoria`, `src` y `poster`.

## Recomendaciones

- Exporta en vertical 9:16 (p. ej. 1080×1920).
- Comprime el .mp4 (H.264, ~2–6 MB) para que cargue rápido.
- El clic sobre el video lo reproduce/pausa; el botón de play tiene efecto
  glassmorphism y el título + categoría van sobre un degradado al pie.
