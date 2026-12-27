# ManiBot: página web

Next.js, React, TypeScript y Tailwind CSS. Se exporta como archivos estáticos.

## Empezar

Necesitas Node.js 22 o superior.

```bash
npm install
npm run dev
```

Abre http://localhost:3000.

## Qué editar

| Para cambiar | Archivo |
| --- | --- |
| Número de WhatsApp, dominio, precios y datos legales | `src/lib/sitio.ts` |
| Servicios | `src/lib/servicios.ts` |
| Lista de negocios y sus ejemplos | `src/lib/mas-negocios.ts` y `src/lib/negocios.ts` |
| Respuestas del bot de ManiBot | `src/lib/asistente.ts` |
| Respuestas del bot de muestra | `src/lib/motor.ts` |
| Colores y letras | `src/app/globals.css` |
| Secciones de la página | `src/components/` |

- **Precios:** llena `plan.precio` y pon `definidos: true`. Mientras esté en `false` no se muestra ninguna cifra.
- **Prueba gratis:** `plan.pruebaDias` la anuncia; en 0 no aparece.
- **WhatsApp:** 57 más los 10 dígitos, sin signos.
- **Dominio:** mientras `url` esté vacío, la página pide a los buscadores que no la guarden.

## Antes de subir cambios

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

La carpeta `out/` queda lista para publicar. En Cloudflare Pages: directorio raíz `web`, comando `npm run build` y salida `out`. La versión de Node está en `.nvmrc`.

## Avisos por correo

El formulario y el bot de ManiBot envían cada solicitud a `/api/solicitud`, una función de Cloudflare Pages que manda el correo con [Resend](https://resend.com). Está en `functions/api/solicitud.ts`.

Hoy está apagado: `avisosPorCorreo` está en `false` en `src/lib/sitio.ts` y las solicitudes salen por WhatsApp. Para activarlo, completa la política de datos, ponlo en `true` y guarda dos secretos en Cloudflare. Nunca van en el código:

```bash
npx wrangler pages secret put RESEND_API_KEY --project-name manibot
npx wrangler pages secret put CORREO_ALERTAS --project-name manibot
```

- `CORREO_ALERTAS` es a quién le llegan los avisos; varios correos se separan con coma.
- Sin dominio propio, Resend solo entrega al correo con el que se creó la cuenta. Con un dominio verificado se agrega `CORREO_REMITENTE`.
- Después de cambiar un secreto hay que volver a publicar, desde esta carpeta, para que se suba también `functions/`.
- Si el correo falla o no está activo, la página ofrece enviar la solicitud por WhatsApp.
