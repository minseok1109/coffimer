import { mkdir, readdir } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { $ } from 'bun';

const LANDING_DIR = 'app/_landing';
const OUTPUT_DIR = join(LANDING_DIR, 'fonts');
const PRETENDARD_SOURCE = 'node_modules/pretendard/dist/web/variable/woff2/PretendardVariable.woff2';
const NOTO_SERIF_KR_URL = 'https://github.com/google/fonts/raw/main/ofl/notoserifkr/NotoSerifKR%5Bwght%5D.ttf';
const UI_WEIGHT_RANGE = 'wght=400:700';
const EDITORIAL_WEIGHT = 'wght=700';
const EDITORIAL_FONT_MARKER = 'editorialFont';
const CAPTURE_VIEWPORTS = [
    { width: 1440, height: 900 },
    { width: 390, height: 844 },
];
const PRINTABLE_ASCII = Array.from({ length: 95 }, (_, index) => String.fromCharCode(32 + index)).join('');
const EXTRA_GLYPHS = '·–—°μ©…→';
const TABULAR_NUMERALS_FEATURE = '--layout-features+=tnum';

async function collectSourceCharacters() {
    const files = (await readdir(LANDING_DIR)).filter((file) => /\.(ts|tsx)$/.test(file));
    const characters = new Set(PRINTABLE_ASCII + EXTRA_GLYPHS);
    for (const file of files) {
        const source = await Bun.file(join(LANDING_DIR, file)).text();
        for (const character of source) characters.add(character);
    }
    return [...characters].join('');
}

async function collectRenderedEditorialCharacters(url) {
    const characters = new Set(PRINTABLE_ASCII);
    const collectScript = `(() => {
        const found = new Set();
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        while (walker.nextNode()) {
            const element = walker.currentNode.parentElement;
            if (!element || element.closest('script, style')) continue;
            if (!getComputedStyle(element).fontFamily.includes('${EDITORIAL_FONT_MARKER}')) continue;
            for (const character of walker.currentNode.textContent) found.add(character);
        }
        return [...found].join('');
    })()`;
    for (const viewport of CAPTURE_VIEWPORTS) {
        await using view = new Bun.WebView(viewport);
        await view.navigate(url);
        for (const character of await view.evaluate(collectScript)) characters.add(character);
    }
    return [...characters].join('');
}

async function ensureNotoSerifSource(cacheDir) {
    const target = join(cacheDir, 'NotoSerifKR-VF.ttf');
    if (await Bun.file(target).exists()) return target;
    const response = await fetch(NOTO_SERIF_KR_URL);
    if (!response.ok) throw new Error(`Noto Serif KR download failed: ${response.status}`);
    await Bun.write(target, await response.arrayBuffer());
    return target;
}

async function limitWeights(source, axisLimit, output) {
    await $`uvx --with brotli --from fonttools fonttools varLib.instancer ${source} ${axisLimit} -o ${output}`.quiet();
}

async function subset(source, output, textFile) {
    await $`uvx --with brotli --from fonttools pyftsubset ${source} --text-file=${textFile} --flavor=woff2 ${TABULAR_NUMERALS_FEATURE} --output-file=${output}`.quiet();
}

const renderedPageUrl = process.argv[2];
const cacheDir = join(tmpdir(), 'coffimer-landing-fonts');
await mkdir(cacheDir, { recursive: true });
await mkdir(OUTPUT_DIR, { recursive: true });

const uiTextFile = join(cacheDir, 'ui-characters.txt');
await Bun.write(uiTextFile, await collectSourceCharacters());

const editorialTextFile = join(cacheDir, 'editorial-characters.txt');
const editorialCharacters = renderedPageUrl
    ? await collectRenderedEditorialCharacters(renderedPageUrl)
    : await Bun.file(uiTextFile).text();
await Bun.write(editorialTextFile, editorialCharacters);

const pretendardLimited = join(cacheDir, 'Pretendard-400-700.ttf');
await limitWeights(PRETENDARD_SOURCE, UI_WEIGHT_RANGE, pretendardLimited);
await subset(pretendardLimited, join(OUTPUT_DIR, 'pretendard-landing.woff2'), uiTextFile);

const notoLimited = join(cacheDir, 'NotoSerifKR-700.ttf');
await limitWeights(await ensureNotoSerifSource(cacheDir), EDITORIAL_WEIGHT, notoLimited);
await subset(notoLimited, join(OUTPUT_DIR, 'noto-serif-kr-landing.woff2'), editorialTextFile);

const editorialScope = renderedPageUrl ? `glyphs rendered at ${renderedPageUrl}` : 'every landing source character';
console.log(`Subset fonts written to ${OUTPUT_DIR} (serif: ${editorialScope}).`);
console.log('After changing landing copy, run `bun run build && bun run start`, then: bun scripts/subset-landing-fonts.mjs http://localhost:3000');
