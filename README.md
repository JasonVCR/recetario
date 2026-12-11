# 330 Recetas Airfryer

## Descripción

Crea una página de venta de una sola pantalla (landing page, scroll corto), mobile first, para un producto digital llamado "330 Recetas para Freidora de Aire". Público: personas que tienen airfryer y no saben qué cocinar.

## Stack

React 19 · TypeScript · Vite · Tailwind CSS · PWA

## Estructura

- `/src/App.tsx` — punto de entrada
- `/src/components/Hero.tsx` — Presenta el producto, el título y subtítulo exactos, el botón de compra con microcopy y el espacio reservado para el mockup del celular.
- `/src/components/ComoFunciona.tsx` — Expone los tres pasos de compra, elección y preparación en el orden solicitado.
- `/src/components/DemoGancho.tsx` — Muestra el truco incluido para convertir recetas de horno a airfryer.
- `/src/components/Oferta.tsx` — Presenta qué incluye el producto, el precio indicado y el CTA de compra.
- `/src/components/Garantia.tsx` — Presenta el texto exacto de la garantía de 30 días y conserva visible el marcador de correo.
- `/src/components/CtaFinal.tsx` — Cierra la página con el título, botón de compra y microcopy exactos.

## Publicar en Cloudflare Workers

El archivo `wrangler.jsonc` configura el Worker `recetasairfrier` como sitio estático: sirve la carpeta `./dist` y devuelve `index.html` en cualquier ruta. Un Worker no acepta el código fuente suelto: primero hay que compilar con `npm run build`. El ZIP del proyecto solo contiene el código fuente, no una carpeta `dist/` compilada.

### Opción A: Cloudflare compila desde GitHub (Workers Builds)

1. En el panel de Cloudflare abre el Worker `recetasairfrier` → **Settings** → **Build**.
2. Conecta el repositorio `recetario` de GitHub (la rama con `wrangler.jsonc`; si usas `main`, acepta antes la solicitud de cambios).
3. Comando de compilación: `npm run build`
4. Comando de despliegue: `npx wrangler deploy`
5. Guarda y lanza un despliegue. La landing quedará en la dirección `workers.dev` del Worker.

### Opción B: desde un equipo con Node.js

Requiere Node.js 20.19 o superior y haber iniciado sesión en Cloudflare con Wrangler:

```bash
npm install && npm run build && npx wrangler deploy
```

### Opción C: sin Cloudflare

Si prefieres no pasar por Cloudflare, pulsa **Publicar** en la parte superior de Cosmos: obtienes una dirección pública de la landing sin compilar nada.

## Navegación

La landing es una página pública de una sola ruta; sus botones de compra abren el enlace de Hotmart en una pestaña nueva.

---

_Generado con Cosmos Code_
