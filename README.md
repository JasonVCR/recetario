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

## Instalación

```bash
npm install
npm run dev    # desarrollo (Vite)
npm run build  # build de producción → dist/
```

## Variables de entorno

Copia `.env.example` a `.env.local` y completa:

- `VITE_SUPABASE_URL` — URL de tu proyecto Supabase (Settings → API).
- `VITE_SUPABASE_ANON_KEY` — anon/publishable key del mismo proyecto.

Las variables `VITE_*` son públicas en el navegador: **nunca** pongas la `service_role` ni otros secretos aquí.

## Conexión Supabase (manual)

1. Crea (o reutiliza) un proyecto en [supabase.com](https://supabase.com) y copia URL + anon key a `.env.local`.
2. Aplica los SQL de `/supabase/migrations` en orden (SQL Editor del dashboard, o `supabase db push` con la CLI).
3. Si el repo trae `/supabase/functions`, publícalas con `supabase functions deploy <nombre>` (CLI logueada en tu proyecto).
4. Configura los secrets que cada function lea con `Deno.env.get(...)` en Dashboard → Edge Functions → Secrets.

## Configuración Hotmart

1. Crea tus credenciales en Hotmart (Herramientas → Credenciales de desarrollador).
2. Configura estos secrets en las Edge Functions de TU Supabase (nunca en el código): `HOTMART_CLIENT_ID`, `HOTMART_CLIENT_SECRET`, `HOTMART_BASIC_TOKEN`, `HOTMART_HOTTOK` y `HOTMART_RECONCILE_SECRET` (32 bytes aleatorios).
3. Registra el webhook (Webhook 2.0) apuntando a la function `hotmart-webhook` de tu proyecto y envía el evento de prueba.
4. La reconciliación programada usa `HOTMART_RECONCILE_SECRET`; guárdalo también en Vault si programas el cron con pg_cron.

## Deploy en Vercel

1. Importa el repositorio en [vercel.com](https://vercel.com) (framework: Vite).
2. Build command `npm run build`, output `dist/`.
3. Carga las variables `VITE_*` de `.env.example` en Settings → Environment Variables.
4. En Supabase → Auth → URL Configuration agrega el dominio de Vercel a los redirects si tu app usa login.

## Integración continua

El workflow `.github/workflows/cosmos-build.yml` valida el build en cada push y, si falta `package-lock.json`, lo genera y propone un PR con el lockfile.

## Navegación

SPA con React Router y fallback de navegación para publicación.

---

_Generado con Cosmos Code_
