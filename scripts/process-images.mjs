// Gera cópias das fotos para o site, SEM metadados (EXIF, ICC, XMP, C2PA).
// Entrada: images/work/<nome>.jpg (originais, fora do git), só as fotos de PHOTOS
// Saída:   public/images/work/<nome>-<largura>.webp (vai para o git)
// Uso:     npm run images                          (todas)
//          npm run images -- knupp-fireplace-01    (só as citadas)
import { mkdir, readFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const INPUT_DIR = "images/work";
const OUTPUT_DIR = "public/images/work";
const WIDTHS = [480, 828, 1200, 1600, 2048]; // limitadas à largura da foto
const QUALITY = 78;

// Só estas fotos viram cópias para o site: a do hero e as da galeria
// (src/data/work.ts). Foto nova no site entra aqui também.
const PHOTOS = [
  "knupp-floor-pattern-01", // hero
  "knupp-bathroom-tub-01",
  "knupp-shower-01",
  "knupp-shower-niche-01",
  "knupp-fireplace-01",
  "knupp-kitchen-backsplash-01",
];

// NOVO: ajustes por foto. Só endireitar e recortar (nada de retoque no trabalho).
// angle: graus no sentido horário. O recorte tira as bordas da rotação.
// center: ponto (em px da foto já endireitada) que deve ficar no meio.
// crop: recorte direto, em px do original, sem endireitar.
const ADJUSTMENTS = {
  "knupp-floor-pattern-01": { angle: 2.8, center: { x: 890, y: 715 } },
  // 4:3 sem o topo e a lateral direita: na galeria do celular a legenda não cobre o fogo
  "knupp-fireplace-01": { crop: { left: 0, top: 917, width: 3290, height: 2467 } },
};

// Recorte em retrato do hero, para celular em pé: mesma altura, só perde as laterais
// (que o object-fit: cover já cortava), com o encontro das peças no centro.
// A largura precisa ter a mesma paridade da foto (1780) para o centro não andar 1 px.
const PORTRAIT = { name: "knupp-floor-pattern-01", width: 934, quality: 65 };

// Marcadores que não podem sobrar no arquivo final
const FORBIDDEN = ["Exif", "c2pa", "jumb", "http://ns.adobe.com/xap", "ICC_PROFILE"];

// NOVO: gira a foto e recorta o maior retângulo, na mesma proporção, sem bordas.
async function straighten(source, angle) {
  const { width, height } = await sharp(source).metadata();
  const radians = (Math.abs(angle) * Math.PI) / 180;
  const cos = Math.cos(radians);
  const sin = Math.sin(radians);
  const scale = Math.min(
    width / (width * cos + height * sin),
    height / (width * sin + height * cos),
  );
  const cropWidth = Math.floor(width * scale);
  const cropHeight = Math.floor(height * scale);

  const { data, info } = await sharp(source)
    .rotate(angle)
    .png() // intermediário sem perda (evita comprimir duas vezes)
    .toBuffer({ resolveWithObject: true });

  return sharp(data)
    .extract({
      left: Math.round((info.width - cropWidth) / 2),
      top: Math.round((info.height - cropHeight) / 2),
      width: cropWidth,
      height: cropHeight,
    })
    .png()
    .toBuffer();
}

// Recorta o maior retângulo, na proporção original, com `center` no meio.
async function centerOn(source, center, aspect) {
  const { width, height } = await sharp(source).metadata();
  const halfWidth = Math.min(center.x, width - center.x);
  const halfHeight = Math.min(center.y, height - center.y);
  const cropWidth = Math.floor(Math.min(2 * halfWidth, 2 * halfHeight * aspect));
  const cropHeight = Math.floor(cropWidth / aspect);

  return sharp(source)
    .extract({
      left: Math.round(center.x - cropWidth / 2),
      top: Math.round(center.y - cropHeight / 2),
      width: cropWidth,
      height: cropHeight,
    })
    .png()
    .toBuffer();
}

// Conferência: o arquivo gerado não pode ter metadados
async function assertClean(target) {
  const buffer = await readFile(target);
  const found = FORBIDDEN.filter((marker) => buffer.includes(marker));
  if (found.length > 0) {
    throw new Error(`${target} still has metadata: ${found.join(", ")}`);
  }
}

// Só recorta: não redimensiona, então nunca amplia
async function portraitCrop(source, baseName) {
  const meta = await sharp(source).metadata();
  const target = path.join(OUTPUT_DIR, `${baseName}-portrait-${PORTRAIT.width}.webp`);
  const info = await sharp(source)
    .extract({
      left: Math.round((meta.width - PORTRAIT.width) / 2),
      top: 0,
      width: PORTRAIT.width,
      height: meta.height,
    })
    .webp({ quality: PORTRAIT.quality, effort: 6 })
    .toFile(target);

  await assertClean(target);
  return `portrait ${info.width}x${info.height} ${Math.round(info.size / 1024)}KB`;
}

async function processFile(baseName) {
  const original = path.join(INPUT_DIR, `${baseName}.jpg`);
  const adjustment = ADJUSTMENTS[baseName];
  let source = original;
  if (adjustment?.crop) {
    source = await sharp(original).extract(adjustment.crop).png().toBuffer();
  } else if (adjustment) {
    // Proporção da original (4:3), mantida no recorte final
    const { width, height } = await sharp(original).metadata();
    source = await straighten(original, adjustment.angle);
    source = await centerOn(source, adjustment.center, width / height);
  }
  const results = [];

  // NOVO: o nome usa a largura REAL gerada (o recorte pode deixar a foto
  // menor que 2048), para o srcSet da Fase 6 ficar exato.
  const { width: sourceWidth } = await sharp(source).metadata();
  const widths = [...new Set(WIDTHS.map((width) => Math.min(width, sourceWidth)))];

  for (const width of widths) {
    const target = path.join(OUTPUT_DIR, `${baseName}-${width}.webp`);

    // rotate() aplica a orientação do EXIF antes de descartá-lo.
    // Sem withMetadata(), o sharp não copia nenhum metadado.
    const info = await sharp(source)
      .rotate()
      .resize({ width })
      .webp({ quality: QUALITY })
      .toFile(target);

    await assertClean(target);

    results.push(`${info.width}x${info.height} ${Math.round(info.size / 1024)}KB`);
  }

  if (baseName === PORTRAIT.name) results.push(await portraitCrop(source, baseName));

  console.log(`${baseName}: ${results.join(" | ")}`);
}

async function main() {
  await mkdir(OUTPUT_DIR, { recursive: true });

  // Nomes passados na linha de comando; sem nenhum, processa todas
  const requested = process.argv.slice(2);
  const unknown = requested.filter((name) => !PHOTOS.includes(name));
  if (unknown.length > 0) {
    throw new Error(`Not in PHOTOS: ${unknown.join(", ")}`);
  }
  const names = requested.length > 0 ? requested : PHOTOS;

  for (const baseName of names) {
    await processFile(baseName);
  }

  console.log(`Done: ${names.length} photos.`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
