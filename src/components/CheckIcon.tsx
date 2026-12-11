// Ícone "check" do Lucide 1.89.0 — © Lucide Icons and Contributors, licença ISC
// (ver CREDITS.md). Decorativo (aria-hidden): o texto ao lado já diz tudo.
// A cor vem de quem usa (currentColor).
export function CheckIcon() {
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
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}
