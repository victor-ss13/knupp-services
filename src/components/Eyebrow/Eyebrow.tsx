import styles from "./Eyebrow.module.scss";

// Props: como os @Input() de um componente Angular, mas tipados num objeto
type EyebrowProps = {
  number: string;
  label: string;
};

// Rótulo de seção "01 ── THE WORK". Server Component, sem JavaScript.
export function Eyebrow({ number, label }: EyebrowProps) {
  return (
    <p className={styles.eyebrow}>
      <span className={styles.number}>{number}</span>
      {/* traço decorativo: o leitor de tela pula */}
      <span className={styles.rule} aria-hidden="true" />
      <span>{label}</span>
    </p>
  );
}
