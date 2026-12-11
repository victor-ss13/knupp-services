// Ícone "arrow-up-right" do Lucide 1.89.0 — © Lucide Icons and Contributors, licença ISC
// (ver CREDITS.md). Decorativo: o texto do link ao lado já diz o que ele faz.
// A cor vem de quem usa (currentColor), porque o Service area também vai usar a seta.
export function ArrowUpRightIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      style={{ width: "var(--icon-sm)", height: "var(--icon-sm)", flex: "none" }}
    >
      <path d="M7 7h10v10" />
      <path d="M7 17 17 7" />
    </svg>
  );
}
