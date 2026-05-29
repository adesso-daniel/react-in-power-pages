import { defineConfig } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import * as fs from 'node:fs'
import * as path from 'node:path'

// Name of the page you've created (adx_name in webpage.yml?)
const pageName = 'ReactTest';
const language = 'en-US';
const rootDir = path.resolve(__dirname);
const indexHtmlPath = path.resolve(rootDir, 'index.html');

// Directory of the web page where the component should render
const outputDir = path.resolve(rootDir, '../findrop---findrop/web-pages/reacttest/content-pages');
const copyHtmlDest = path.join(outputDir, `${pageName}.${language}.webpage.copy.html`);

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    {
      name: 'copy-and-rename-index-html',
      writeBundle: async () => {
        const template = fs.readFileSync(indexHtmlPath, 'utf-8').trimEnd();
        const output = template;
        fs.writeFileSync(copyHtmlDest, output, 'utf-8');
      },
    },
  ],
  build: {
    emptyOutDir: false,
    outDir: path.relative(__dirname, outputDir),
    emitAssets: true,
    assetsDir: '',
    minify: true,
    rolldownOptions: {
      input: {
        app: 'src/main.js',
      },
      output: {
        entryFileNames: `${pageName}.${language}.webpage.custom_javascript.js`,
        assetFileNames: `${pageName}.${language}.webpage.custom_css.css`,
      },
    },
  },
})
