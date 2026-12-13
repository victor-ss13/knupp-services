// Ícone "star" do Lucide 1.89.0 — © Lucide Icons and Contributors, licença ISC
// (ver CREDITS.md). Decorativo (aria-hidden): a nota existe em texto ("4 of 5").
// A cor faz parte do significado no DESIGN.md, então mora aqui:
// cheia = gold (ícone), vazia = só contorno em line-strong.
type StarIconProps = {
  filled: boolean; // @Input() booleano: true = estrela da nota, false = estrela que falta
};

export function StarIcon({ filled }: StarIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      // cheia: preenche com a cor atual; vazia: sem preenchimento (só o contorno)
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      style={{
        width: "var(--icon-sm)",
        height: "var(--icon-sm)",
        flex: "none",
        color: filled ? "var(--color-gold)" : "var(--color-line-strong)",
      }}
    >
      <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z" />
    </svg>
  );
}
