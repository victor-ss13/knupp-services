import styles from "./CoastDrawing.module.scss";

// Desenho abstrato e decorativo da área de atendimento. NÃO é um mapa real: a curva é
// inventada (cidades e condados ainda não foram confirmados, então o site não promete nenhum).
// Server Component: é só SVG, nenhum JS vai para o navegador.

// Linha de costa do mockup (coordenadas de um quadro 400×800), reaproveitada 4 vezes
const COAST =
  "M120 0c10 60 30 110 40 170 12 70 40 120 65 180 25 60 45 110 65 170 15 50 30 90 28 140-2 40-18 80-50 110";

// A costa gold e 3 cópias deslocadas para a direita que vão sumindo (x e opacidade vêm do mockup).
// São medidas da ilustração, não espaçamento de layout, por isso não usam os tokens de espaço.
const LINES = [
  { x: 0, className: styles.coast, opacity: 1 },
  { x: 26, className: styles.contour, opacity: 0.65 },
  { x: 52, className: styles.contour, opacity: 0.4 },
  { x: 78, className: styles.contour, opacity: 0.15 },
] as const;

// Linhas de latitude a cada 80. O "+ 0.5" encaixa a linha de 1px no pixel
const LATITUDES = [80, 160, 240, 320, 400] as const;

export function CoastDrawing() {
  return (
    <svg
      viewBox="0 0 560 480"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={styles.drawing}
    >
      {LINES.map((line) => (
        // scale(0.98 0.6): o mockup estica o traço de 400×800 para 392×480 (não é proporcional)
        <path
          key={line.x}
          className={line.className}
          d={COAST}
          opacity={line.opacity}
          transform={`translate(${line.x} 0) scale(0.98 0.6)`}
        />
      ))}
      {LATITUDES.map((y) => (
        <line key={y} className={styles.latitude} x1={0} x2={560} y1={y + 0.5} y2={y + 0.5} />
      ))}
    </svg>
  );
}
