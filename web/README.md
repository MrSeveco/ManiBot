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
| Negocios de la demostración | `src/lib/negocios.ts` |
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
