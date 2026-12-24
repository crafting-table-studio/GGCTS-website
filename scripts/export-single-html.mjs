import fs from 'node:fs';
import path from 'node:path';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const distHtmlPath = path.join(distDir, 'index.html');
const logoRelativePath = 'assets/aistudio/101906cc-3484-4bf7-9b06-81c35b985c30_0cc3aefb.jpg';
const logoDiskPath = path.join(rootDir, 'public', logoRelativePath);
const outputDir = path.join(rootDir, 'export');
const outputPath = path.join(outputDir, 'index.html');

if (!fs.existsSync(distHtmlPath)) {
  throw new Error('dist/index.html not found. Run "npm run build" first.');
}

let html = fs.readFileSync(distHtmlPath, 'utf8');

function resolveDistAssetPath(href) {
  const match = href.match(/^(?:\/GGCTS-website)?(\/assets\/.+)$/);
  if (!match) return null;
  return path.join(distDir, match[1].replace(/^\//, ''));
}

// Inline compiled stylesheet(s)
const cssLinkRegex = /<link\s+rel="stylesheet"[^>]*href="([^"]+)"[^>]*\/?>/gi;
html = html.replace(cssLinkRegex, (match, href) => {
  const cssPath = resolveDistAssetPath(href);
  if (!cssPath) return match;
  const css = fs.readFileSync(cssPath, 'utf8').replace(/<\/style/gi, '<\\/style');
  return `<style>\n${css}\n</style>`;
});

// Convert local Ghost Game emblem to inline base64 data URI
let logoDataUri = null;
if (fs.existsSync(logoDiskPath)) {
  const logoBuffer = fs.readFileSync(logoDiskPath);
  logoDataUri = `data:image/jpeg;base64,${logoBuffer.toString('base64')}`;
} else {
  throw new Error(`Logo asset not found at ${logoDiskPath}`);
}

// Extract and inline compiled module script right before </body>
const scriptsToInline = [];
const scriptSrcRegex = /<script\s+type="module"[^>]*src="([^"]+)"[^>]*><\/script>/gi;
html = html.replace(scriptSrcRegex, (match, src) => {
  const jsPath = resolveDistAssetPath(src);
  if (!jsPath) return match;
  let js = fs.readFileSync(jsPath, 'utf8');

  // Inline logo path inside JS bundle (handles plain or base-prefixed paths)
  const logoCandidates = [
    `/GGCTS-website/${logoRelativePath}`,
    `/${logoRelativePath}`,
    logoRelativePath,
  ];
  let replaced = false;
  for (const candidate of logoCandidates) {
    if (js.includes(candidate)) {
      js = js.split(candidate).join(logoDataUri);
      replaced = true;
    }
  }
  if (!replaced) {
    throw new Error(`Expected logo reference "${logoRelativePath}" inside ${src}`);
  }
  // If Hero.tsx prefixed logoPath with /GGCTS-website/, strip that prefix from the data URI
  js = js.split('`/GGCTS-website/${STUDIO_INFO.logoPath}`').join('STUDIO_INFO.logoPath');
  js = js.split('`/GGCTS-website/${').join('`${');

  // Escape any literal </script occurrences inside JS strings safely
  js = js.replace(/<\/script/gi, '<\\/script');

  scriptsToInline.push({ js, isModule: true });
  return '';
});

if (scriptsToInline.length === 0) {
  throw new Error('No compiled /assets/*.js script tag found in dist/index.html');
}

const inlineScriptsBlock = scriptsToInline
  .map(({ js, isModule }) =>
    isModule ? `<script type="module">\n${js}\n</script>` : `<script>\n${js}\n</script>`
  )
  .join('\n');

html = html.replace('</body>', () => `${inlineScriptsBlock}\n</body>`);

fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(outputPath, html, 'utf8');

const stats = fs.statSync(outputPath);
console.log(
  `Exported standalone single-file HTML: ${path.relative(rootDir, outputPath)} (${(stats.size / 1024).toFixed(1)} KB)`
);
