// Gera cópias das fotos para o site, SEM metadados (EXIF, ICC, XMP, C2PA).
// Entrada: images/work/*.jpg (originais, fora do git)
// Saída:   public/images/work/<nome>-<largura>.webp (vai para o git)
// Uso:     npm run images
import { readdir, mkdir, readFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const INPUT_DIR = "images/work";
const OUTPUT_DIR = "public/images/work";
const WIDTHS = [480, 828, 1200, 1600, 2048]; // limitadas à largura da foto
const QUALITY = 78;

// NOVO: ajustes por foto. Só endireitar e recortar (nada de retoque no trabalho).
// angle: graus no sentido horário. O recorte tira as bordas da rotação.
// center: ponto (em px da foto já endireitada) que deve ficar no meio.
const ADJUSTMENTS = {
  "knupp-floor-pattern-01": { angle: 2.8, center: { x: 890, y: 715 } },
};

// Marcadores que não podem sobrar no arquivo final
const FORBIDDEN = [
  "Exif",
  "c2pa",
  "jumb",
  "http://ns.adobe.com/xap",
  "ICC_PROFILE",
];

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
  const cropWidth = Math.floor(
    Math.min(2 * halfWidth, 2 * halfHeight * aspect),
  );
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

async function processFile(fileName) {
  const baseName = path.parse(fileName).name;
  const original = path.join(INPUT_DIR, fileName);
  const adjustment = ADJUSTMENTS[baseName];
  let source = original;
  if (adjustment) {
    // Proporção da original (4:3), mantida no recorte final
    const { width, height } = await sharp(original).metadata();
    source = await straighten(original, adjustment.angle);
    source = await centerOn(source, adjustment.center, width / height);
  }
  const results = [];

  // NOVO: o nome usa a largura REAL gerada (o recorte pode deixar a foto
  // menor que 2048), para o srcSet da Fase 6 ficar exato.
  const { width: sourceWidth } = await sharp(source).metadata();
  const widths = [
    ...new Set(WIDTHS.map((width) => Math.min(width, sourceWidth))),
  ];

  for (const width of widths) {
    const target = path.join(OUTPUT_DIR, `${baseName}-${width}.webp`);

    // rotate() aplica a orientação do EXIF antes de descartá-lo.
    // Sem withMetadata(), o sharp não copia nenhum metadado.
    const info = await sharp(source)
      .rotate()
      .resize({ width })
      .webp({ quality: QUALITY })
      .toFile(target);

    // Conferência: o arquivo gerado não pode ter metadados
    const buffer = await readFile(target);
    const found = FORBIDDEN.filter((marker) => buffer.includes(marker));
    if (found.length > 0) {
      throw new Error(`${target} still has metadata: ${found.join(", ")}`);
    }

    results.push(
      `${info.width}x${info.height} ${Math.round(info.size / 1024)}KB`,
    );
  }

  console.log(`${baseName}: ${results.join(" | ")}`);
}

async function main() {
  await mkdir(OUTPUT_DIR, { recursive: true });
  const files = (await readdir(INPUT_DIR)).filter((name) =>
    /\.jpe?g$/i.test(name),
  );

  for (const fileName of files) {
    await processFile(fileName);
  }

  console.log(`Done: ${files.length} photos.`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
