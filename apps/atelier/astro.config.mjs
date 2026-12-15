import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath } from 'url';

/* Una copia ospitata altrove (15 dic 2026, come Intesa il 25 nov): AdobeCorp e
   alcune reti partner bloccano *.github.io via DNS. EDF_SITE / EDF_BASE / EDF_OUT
   spostano dominio, percorso e cartella; vuote, non cambiano niente.
   Vedi `scripts/awesome-pack-atelier.sh`. */
const SITE_ALTROVE = (process.env.EDF_SITE ?? '').trim();
const BASE_ALTROVE = (process.env.EDF_BASE ?? '').trim();
const OUT_ALTROVE = (process.env.EDF_OUT ?? '').trim();

export default defineConfig({
  site: SITE_ALTROVE || 'https://agargiulo-adbe.github.io',
  base: BASE_ALTROVE || '/experience-design-factory/atelier',
  outDir: OUT_ALTROVE || './dist',
  output: 'static',
  trailingSlash: 'always',
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: {
        '@edf/core': fileURLToPath(new URL('../../packages/core/src', import.meta.url)),
      },
    },
  },
});
