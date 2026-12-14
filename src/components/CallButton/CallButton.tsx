import { PhoneIcon } from "@/components/PhoneIcon";
import { site } from "@/config/site";
import styles from "./CallButton.module.scss";

// Botão dourado "Call 772-985-2631": a ação principal do site.
// Um componente só, usado na galeria agora e no CTA final depois.
export function CallButton({ label }: { label: string }) {
  return (
    <a href={site.phone.href} className={styles.button}>
      <PhoneIcon />
      <span>
        {label} <span className={styles.number}>{site.phone.display}</span>
      </span>
    </a>
  );
}
