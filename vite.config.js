import { defineConfig } from 'vite';
import vituum from 'vituum';
import nunjucks from '@vituum/vite-plugin-nunjucks';

export default defineConfig({
  plugins: [
    vituum({
      templates: {
        format: 'nunjucks'
      },
      // DIT IS DE OPLOSSING VOOR VITUUM 2.0 + ROLLDOWN:
      // We vertellen Vituum via zijn eigen configuratie welke pagina's hij moet builden.
      pages: {
        input: ['./src/pages/index.njk']
      }
    }),
    nunjucks({
      globals: {
        siteTitle: "Mijn Vituum 2.0 Website"
      }
    })
  ]
  // Je kunt het losse 'build' blok met rollupOptions hier nu helemaal weghalen!
});