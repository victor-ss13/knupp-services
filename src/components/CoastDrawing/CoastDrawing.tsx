import styles from "./CoastDrawing.module.scss";

// Desenho decorativo do sul da Flórida: só a linha da costa, sem cidades, condados ou pinos.
// Ele mostra a geografia; NÃO marca onde a Knupp atende (isso continua sendo só "South Florida").
// Fonte: contorno estadual do U.S. Census Bureau (domínio público) via us-atlas 3.0.1 (ISC),
// recortado entre 24,4° e 27,5° N e simplificado para ~110 pontos (ver CREDITS.md).
// Server Component: é só SVG, nenhum JS vai para o navegador.
const COAST =
  "M434.8 0L440.3 18.7L453.3 47.9L456.4 60.4L462.9 75L471.4 109.5L470.9 141L459.4 235.7L459.4 258.3L457.9 269L454.4 279.8L454.4 285.7L451.3 282.6L452.8 275.8L450.3 273.1L442.3 276.4L437.3 290.1L434.3 292.4L433.8 300.9L429.7 306.3L428.7 316.7L431.2 321.1L430.2 327.3L433.2 329.4L429.2 336.5L425.2 338.2L424.7 344.8L435.3 339.6L451.3 308.1L451.3 313.6L447.3 324.7L430.2 354.4L425.7 365.4L396.1 396.4L384 405.3L382.5 403.6L406.6 382L410.1 374.9L411.6 364.1L414.2 359.8L411.1 356.7L406.6 358.2L403.1 354.7L400.1 357.1L383 360L376 365.5L371.4 366.3L362.4 360.3L353.4 362L349.8 367.5L324.7 370.7L316.2 363.8L312.1 354.7L313.2 344.1L316.2 336.1L319.2 336.5L318.2 329.9L312.1 317L306.6 310.7L307.6 306.1L303.6 297.8L298.1 293.6L295.6 282.2L292.5 279.8L287 281.8L282.5 268.3L270.4 264.1L269.9 262L259.4 256.9L248.8 249.6L243.3 251.3L239.3 256.5L231.2 239.7L223.7 219.9L221.2 196.7L217.7 182.2L214.2 174.5L200.1 159.4L194.6 158.2L194.1 151.3L188 148.2L188 156.7L181 158.2L180.5 149.4L176.5 134.3L170.4 127.4L171.9 124.2L178.5 124.6L183 129.9L188.5 108.6L187.5 97.1L183.5 95.2L183.5 89.9L187.5 88.5L185.5 84.4L179.5 84.9L177 89.3L171.4 90.8L175.5 110.6L170.9 113.3L160.9 114.7L158.4 121.4L158.4 111.4L155.4 104.7L146.8 92.1L133.8 68.5L129.2 55.9L119.7 37.2L106.1 17.2L99.1 9.7L97.1 2";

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
      data-reveal
    >
      <path className={styles.coast} d={COAST} />
      {LATITUDES.map((y) => (
        <line key={y} className={styles.latitude} x1={0} x2={560} y1={y + 0.5} y2={y + 0.5} />
      ))}
    </svg>
  );
}
