import { PhoneIcon } from "@/components/PhoneIcon";
import { site } from "@/config/site";
import { en } from "@/i18n/en";
import styles from "./CallButton.module.scss";

// Botão dourado "Call 772-985-2631": a ação principal do site.
// Um componente só, usado na galeria agora e no CTA final depois.
export function CallButton() {
  return (
    <a href={site.phone.href} className={styles.button}>
      <PhoneIcon />
      {`${en.common.call} ${site.phone.display}`}
    </a>
  );
}
