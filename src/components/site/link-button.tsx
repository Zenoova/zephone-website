import Link from "next/link";
import type { ComponentProps } from "react";

import styles from "@/components/arc/button/button.module.css";

type Props = Omit<ComponentProps<typeof Link>, "className"> & {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  external?: boolean;
};

/**
 * A link that looks like an Arc UI button: the same stylesheet, on an anchor. Arc's Button is a <button>, which must not wrap a link,
 * and a download is a link (it can be opened in a new tab, copied, crawled).
 */
export function LinkButton({ variant = "primary", size = "md", className, external, children, ...props }: Props) {
  const classes = [styles.button, styles[variant], styles[size], className].filter(Boolean).join(" ");
  return (
    <Link {...props} className={classes} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      <span className={styles.labelPhase}>{children}</span>
    </Link>
  );
}
