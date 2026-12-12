// Ícone "clock-4" do Lucide 1.89.0 — © Lucide Icons and Contributors, licença ISC
// (ver CREDITS.md). Decorativo (aria-hidden): o horário em texto está ao lado.
// A cor vem de quem usa (currentColor).
export function ClockIcon() {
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
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
    </svg>
  );
}
