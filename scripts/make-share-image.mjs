// Gera a imagem da prévia do link (Open Graph): a foto do hero escurecida, com o "K" no centro.
// Sem texto, para servir aos três idiomas. Sem metadados (EXIF, ICC, XMP, C2PA).
// Entrada: a cópia do site da foto do hero e o vetor de src/components/BrandMark.tsx
// Saída:   public/images/knupp-share.jpg (vai para o git)
// Uso:     node scripts/make-share-image.mjs
import { readFile, writeFile } from "node:fs/promises";
import sharp from "sharp";

const PHOTO = "public/images/work/knupp-floor-pattern-01-1780.webp";
const BRAND_MARK = "src/components/BrandMark.tsx";
const OUTPUT = "public/images/knupp-share.jpg";

const WIDTH = 1200;
const HEIGHT = 630;
const MARK_HEIGHT = 340; // cabe também no recorte quadrado do centro (630x630)
const BG = "#14110d"; // DESIGN.md: bg
const GOLD = "#c9a45c"; // DESIGN.md: gold
const VEIL_OPACITY = 0.72;
const MAX_BYTES = 300 * 1024;

const FORBIDDEN = ["Exif", "c2pa", "jumb", "http://ns.adobe.com/xap", "ICC_PROFILE"];

// O desenho vem do componente, para a imagem e o site usarem o mesmo vetor
async function brandMarkSvg() {
  const source = await readFile(BRAND_MARK, "utf8");
  const viewBox = source.match(/viewBox="([^"]+)"/)?.[1];
  const strokeWidth = source.match(/strokeWidth=\{(\d+)\}/)?.[1];
  const paths = [...source.matchAll(/<path d="([^"]+)"/g)].map((match) => match[1]);

  if (!viewBox || !strokeWidth || paths.length === 0) {
    throw new Error(`Could not read the brand mark from ${BRAND_MARK}`);
  }

  const [, , boxWidth, boxHeight] = viewBox.split(" ").map(Number);
  const width = Math.round((MARK_HEIGHT * boxWidth) / boxHeight);

  return Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${MARK_HEIGHT}" viewBox="${viewBox}" ` +
      `fill="${GOLD}" stroke="${GOLD}" stroke-width="${strokeWidth}" stroke-linejoin="round">` +
      paths.map((d) => `<path d="${d}"/>`).join("") +
      "</svg>",
  );
}

async function main() {
  const veil = {
    create: {
      width: WIDTH,
      height: HEIGHT,
      channels: 4,
      background: { r: 0x14, g: 0x11, b: 0x0d, alpha: VEIL_OPACITY },
    },
  };

  const composed = await sharp(PHOTO)
    .resize({ width: WIDTH, height: HEIGHT, fit: "cover", position: "centre" })
    .composite([{ input: veil }, { input: await brandMarkSvg(), gravity: "centre" }])
    .flatten({ background: BG })
    .png() // intermediário sem perda
    .toBuffer();

  // Sem withMetadata(), o sharp não copia nenhum metadado
  const jpeg = await sharp(composed).jpeg({ quality: 82, mozjpeg: true }).toBuffer();

  if (jpeg.length >= MAX_BYTES) {
    throw new Error(`${OUTPUT} would have ${jpeg.length} bytes (limit ${MAX_BYTES})`);
  }
  const found = FORBIDDEN.filter((marker) => jpeg.includes(marker));
  if (found.length > 0) {
    throw new Error(`${OUTPUT} still has metadata: ${found.join(", ")}`);
  }

  await writeFile(OUTPUT, jpeg);
  console.log(`${OUTPUT}: ${WIDTH}x${HEIGHT} ${Math.round(jpeg.length / 1024)}KB`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
