import { defineConfig } from 'vite';
import autoprefixer from 'autoprefixer';

import courseData from './app/data/course';
import shapesData from './app/data/shapes';
import jamosData from './app/data/jamos';
import geometricData from './app/data/geometric';
import wordsData from './app/data/words';

// Split each text block into pages on lines of dashes ("---").
function processText(textSet) {
  const separator = /\n+\s*---+\s*\n+/m;
  return Object.fromEntries(
    Object.entries(textSet).map(([key, raw]) => [key, raw.split(separator).map(s => s.trim())])
  );
}

// JSON the app fetches at runtime from /data/*.json.
// Generated from app/data at build time (and served on the fly in dev).
const dataFiles = {
  'course.json': () => courseData.map(lvl => ({
    ...lvl,
    text: processText(lvl.text),
    rounds: lvl.rounds.map(rnd => ({
      ...rnd,
      text: processText(rnd.text),
    })),
  })),
  'shapes.json': () => shapesData,
  'jamos.json': () => jamosData,
  'geometric.json': () => geometricData,
  'words.json': () => wordsData,
};

function staticData() {
  return {
    name: 'static-data',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const match = req.url && req.url.match(/^\/data\/([\w-]+\.json)(?:\?|$)/);
        if (!match || !dataFiles[match[1]]) return next();
        res.setHeader('Content-Type', 'application/json; charset=utf-8');
        res.end(JSON.stringify(dataFiles[match[1]]()));
      });
    },
    generateBundle() {
      for (const [name, build] of Object.entries(dataFiles)) {
        this.emitFile({ type: 'asset', fileName: `data/${name}`, source: JSON.stringify(build()) });
      }
    },
  };
}

// Client-side routes with fixed URLs get their own index.html so any static
// host serves them with a 200. Dynamic /level/... routes fall back to
// 404.html / 200.html (the SPA fallback conventions of most static hosts).
const fixedRoutes = ['return', 'learnedemall', 'learnedeverything', 'nowwhat', 'credits'];
const PRERENDER = /<!--prerender-->[\s\S]*?<!--\/prerender-->/;

const analytics = `
  <script src="/js/autotrack.js"></script>
  <script>
    (function(i,s,o,g,r,a,m){i['GoogleAnalyticsObject']=r;i[r]=i[r]||function(){
    (i[r].q=i[r].q||[]).push(arguments)},i[r].l=1*new Date();a=s.createElement(o),
    m=s.getElementsByTagName(o)[0];a.async=1;a.src=g;m.parentNode.insertBefore(a,m)
    })(window,document,'script','https://www.google-analytics.com/analytics.js','ga');
    ga('create', 'UA-81188808-1', 'auto');

    ga('require', 'eventTracker');
    ga('require', 'outboundLinkTracker');
    ga('require', 'cleanUrlTracker');
    ga('require', 'pageVisibilityTracker');
    ga('require', 'urlChangeTracker');

    ga('send', 'pageview');
  </script>
`;

function staticPages() {
  return {
    name: 'static-pages',
    apply: 'build',
    enforce: 'post',
    transformIndexHtml: {
      order: 'post',
      handler: html => html.replace('</body>', `${analytics}</body>`),
    },
    generateBundle(_, bundle) {
      const index = bundle['index.html'];
      // The pre-rendered landing markup only belongs on the home page.
      const shell = String(index.source).replace(PRERENDER, '');
      const pages = ['404.html', '200.html', ...fixedRoutes.map(r => `${r}/index.html`)];
      for (const fileName of pages) {
        this.emitFile({ type: 'asset', fileName, source: shell });
      }
    },
  };
}

export default defineConfig({
  publicDir: 'assets',
  // Some old dependencies (e.g. baobab) expect Browserify's `global`.
  define: { global: 'globalThis' },
  build: {
    outDir: 'dist',
    // The audio files are large; don't bother reporting compressed sizes.
    reportCompressedSize: false,
  },
  css: {
    postcss: { plugins: [autoprefixer()] },
  },
  oxc: {
    // React 15 has no automatic JSX runtime.
    jsx: { runtime: 'classic' },
  },
  plugins: [staticData(), staticPages()],
});
