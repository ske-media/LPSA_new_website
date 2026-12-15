import { defineConfig } from 'astro/config';
export default defineConfig({
  site: 'https://laplongesadapte.com',
  output: 'static',
  devToolbar: { enabled: false },
  trailingSlash: 'always',
  // Styles inlined in the page: no render-blocking stylesheet request.
  build: { inlineStylesheets: 'always' },
});
