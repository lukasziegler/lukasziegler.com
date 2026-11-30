import browserSync from 'browser-sync';
import { build, buildPages, buildStyles } from './build.mjs';

const bs = browserSync.create();
const port = Number(process.env.PORT) || 3000;

async function run(label, task, onDone) {
  try {
    const written = await task();
    console.log(`[dev] ${label}: ${written.join(', ')}`);
    onDone();
  } catch (err) {
    console.error(`[dev] ${label} failed:\n${err.message ?? err}`);
    bs.notify(`${label} failed — see terminal`, 5000);
  }
}

await run('build', build, () => {});

bs.init({
  server: 'docs',
  port,
  listen: 'localhost',
  open: false,
  ui: false,
  notify: false,
  ghostMode: false,
  watch: false,
});

// Templates are shared by every page, so any .pug change rebuilds all pages.
bs.watch('src/**/*.pug').on('change', () => run('pages', buildPages, () => bs.reload()));
bs.watch('src/styles/**/*.styl').on('change', () => run('styles', buildStyles, () => bs.reload('styles.css')));
bs.watch(['docs/css/**', 'docs/js/**', 'docs/img/**']).on('change', () => bs.reload());
