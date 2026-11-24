import Link from "next/link";
import styles from "./Button.module.css";

type Variant = "primary" | "ghost" | "light";

function buttonClass(variant: Variant = "primary", className?: string) {
  return [styles.button, styles[variant], className].filter(Boolean).join(" ");
}

export function Button({
  children,
  variant = "primary",
  className,
  href,
  external,
  ...rest
}: {
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  href?: string;
  external?: boolean;
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const classes = buttonClass(variant, className);

  if (href) {
    if (external) {
      return (
        <a
          className={classes}
          href={href}
          target="_blank"
          rel="noreferrer noopener"
        >
          {children}
        </a>
      );
    }

    return (
      <Link className={classes} href={href}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}
