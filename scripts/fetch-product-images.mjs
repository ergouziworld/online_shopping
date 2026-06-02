import { mkdir, readFile, writeFile, access } from 'node:fs/promises';
import { constants } from 'node:fs';
import path from 'node:path';
import process from 'node:process';

const ROOT = process.cwd();
const DEFAULT_CONFIG = path.join(ROOT, 'scripts', 'product-image-keywords.json');
const DEFAULT_OUT_DIR = path.join(ROOT, 'assets', 'products');
const COMMONS_API = 'https://commons.wikimedia.org/w/api.php';

function parseArgs(argv) {
  const args = {
    config: DEFAULT_CONFIG,
    outDir: DEFAULT_OUT_DIR,
    limit: 1,
    force: false,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--config') args.config = path.resolve(argv[++i]);
    else if (arg === '--out-dir') args.outDir = path.resolve(argv[++i]);
    else if (arg === '--limit') args.limit = Number(argv[++i]);
    else if (arg === '--force') args.force = true;
    else if (arg === '--help' || arg === '-h') args.help = true;
  }

  return args;
}

function printHelp() {
  console.log(`
Usage:
  npm run assets:fetch
  npm run assets:fetch -- --limit 2
  node scripts/fetch-product-images.mjs --config scripts/product-image-keywords.json --out-dir assets/products

Options:
  --config   JSON keyword config path
  --out-dir  Output directory
  --limit    Images per item, default 1
  --force    Re-download existing files
`);
}

async function exists(filePath) {
  try {
    await access(filePath, constants.F_OK);
    return true;
  } catch {
    return false;
  }
}

function slugify(input) {
  return input
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 72);
}

function getExt(url, contentType) {
  const cleanUrl = url.split('?')[0];
  const ext = path.extname(cleanUrl).toLowerCase();
  if (['.jpg', '.jpeg', '.png', '.webp'].includes(ext)) return ext === '.jpeg' ? '.jpg' : ext;
  if (contentType?.includes('png')) return '.png';
  if (contentType?.includes('webp')) return '.webp';
  return '.jpg';
}

async function requestJson(url) {
  const response = await fetch(url, {
    headers: {
      'User-Agent': 'ManlanxianFreshMarketPrototype/1.0 (educational prototype image attribution)',
    },
  });
  if (!response.ok) throw new Error(`Request failed ${response.status}: ${url}`);
  return response.json();
}

async function searchCommons(query, limit) {
  const url = new URL(COMMONS_API);
  url.searchParams.set('action', 'query');
  url.searchParams.set('generator', 'search');
  url.searchParams.set('gsrsearch', `${query} filetype:bitmap`);
  url.searchParams.set('gsrnamespace', '6');
  url.searchParams.set('gsrlimit', String(Math.max(limit * 4, 8)));
  url.searchParams.set('prop', 'imageinfo');
  url.searchParams.set('iiprop', 'url|mime|extmetadata');
  url.searchParams.set('iiurlwidth', '900');
  url.searchParams.set('format', 'json');
  url.searchParams.set('origin', '*');

  const data = await requestJson(url);
  const pages = Object.values(data.query?.pages ?? {});

  return pages
    .map((page) => {
      const info = page.imageinfo?.[0];
      const metadata = info?.extmetadata ?? {};
      return {
        title: page.title,
        imageUrl: info?.thumburl ?? info?.url,
        sourceUrl: info?.descriptionurl,
        author: metadata.Artist?.value?.replace(/<[^>]*>/g, '') ?? '',
        license: metadata.LicenseShortName?.value ?? metadata.UsageTerms?.value ?? '',
        credit: metadata.Credit?.value?.replace(/<[^>]*>/g, '') ?? '',
        mime: info?.mime,
      };
    })
    .filter((item) => item.imageUrl && item.mime?.startsWith('image/'))
    .slice(0, limit);
}

async function downloadImage(image, fileBase, outDir, force) {
  const response = await fetch(image.imageUrl, {
    headers: {
      'User-Agent': 'ManlanxianFreshMarketPrototype/1.0 (educational prototype image attribution)',
    },
  });
  if (!response.ok) throw new Error(`Image download failed ${response.status}: ${image.imageUrl}`);

  const contentType = response.headers.get('content-type') ?? image.mime;
  const ext = getExt(image.imageUrl, contentType);
  const filePath = path.join(outDir, `${fileBase}${ext}`);

  if (!force && await exists(filePath)) {
    return { filePath, skipped: true };
  }

  const buffer = Buffer.from(await response.arrayBuffer());
  await writeFile(filePath, buffer);
  return { filePath, skipped: false };
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) {
    printHelp();
    return;
  }

  const rawConfig = await readFile(args.config, 'utf8');
  const items = JSON.parse(rawConfig);
  await mkdir(args.outDir, { recursive: true });

  const credits = [];

  for (const item of items) {
    const query = item.query ?? item.name;
    console.log(`Searching: ${item.name} (${query})`);
    const results = await searchCommons(query, args.limit);

    if (results.length === 0) {
      console.warn(`No image found for ${item.name}`);
      continue;
    }

    for (let index = 0; index < results.length; index += 1) {
      const image = results[index];
      const suffix = results.length > 1 ? `-${index + 1}` : '';
      const fileBase = `${slugify(item.id ?? item.name)}${suffix}`;
      const { filePath, skipped } = await downloadImage(image, fileBase, args.outDir, args.force);
      const relativePath = path.relative(ROOT, filePath).replaceAll('\\', '/');

      credits.push({
        id: item.id,
        name: item.name,
        query,
        file: relativePath,
        sourceTitle: image.title,
        sourceUrl: image.sourceUrl,
        author: image.author,
        license: image.license,
        credit: image.credit,
      });

      console.log(`${skipped ? 'Skipped' : 'Saved'}: ${relativePath}`);
    }
  }

  const creditsPath = path.join(args.outDir, 'credits.json');
  await writeFile(creditsPath, `${JSON.stringify(credits, null, 2)}\n`, 'utf8');
  console.log(`Credits: ${path.relative(ROOT, creditsPath).replaceAll('\\', '/')}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
