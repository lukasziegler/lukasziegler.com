import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import pug from 'pug';
import stylus from 'stylus';
import { minify } from 'html-minifier-terser';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const srcDir = join(root, 'src');
const outDir = join(root, 'docs');
const stylesEntry = join(srcDir, 'styles', 'styles.styl');

// Folders under src/ that hold partials or styles, never standalone pages.
const nonPageDirs = new Set(['templates', 'styles']);

async function findPages(dir = srcDir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const pages = [];
  for (const entry of entries) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      if (dir === srcDir && nonPageDirs.has(entry.name)) continue;
      pages.push(...(await findPages(full)));
    } else if (entry.name.endsWith('.pug') && !entry.name.startsWith('_')) {
      pages.push(full);
    }
  }
  return pages;
}

export async function buildPage(file) {
  const html = pug.renderFile(file, { basedir: srcDir });
  const minified = await minify(html, { collapseWhitespace: true });
  const target = join(outDir, relative(srcDir, file).replace(/\.pug$/, '.html'));
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, minified);
  return relative(root, target);
}

export async function buildPages() {
  const pages = await findPages();
  return Promise.all(pages.map(buildPage));
}

export async function buildStyles() {
  const source = await readFile(stylesEntry, 'utf8');
  const style = stylus(source)
    .set('filename', stylesEntry)
    .set('paths', [join(root, 'node_modules')])
    .set('include css', true)
    .set('compress', true)
    .set('sourcemap', { comment: false });

  const css = await new Promise((ok, fail) => style.render((err, out) => (err ? fail(err) : ok(out))));
  const map = style.sourcemap;
  map.file = 'styles.css';
  map.sources = map.sources.map((s) => relative(outDir, resolve(root, s)));

  await writeFile(join(outDir, 'styles.css'), `${css}\n/*# sourceMappingURL=styles.css.map */\n`);
  await writeFile(join(outDir, 'styles.css.map'), JSON.stringify(map));
  return ['docs/styles.css', 'docs/styles.css.map'];
}

export async function build() {
  const [styles, pages] = await Promise.all([buildStyles(), buildPages()]);
  return [...styles, ...pages];
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const started = performance.now();
  try {
    const written = await build();
    written.forEach((f) => console.log(`  ${f}`));
    console.log(`Built ${written.length} files in ${Math.round(performance.now() - started)} ms`);
  } catch (err) {
    console.error(err.message ?? err);
    process.exit(1);
  }
}
