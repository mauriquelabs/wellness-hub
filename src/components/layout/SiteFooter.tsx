import Link from "next/link";
import type { NavItem } from "@/content/site";
import styles from "./SiteFooter.module.css";

export function SiteFooter({
  brand,
  tagline,
  locale,
  email,
  phone,
  items,
}: {
  brand: string;
  tagline: string;
  locale: string;
  email: string;
  phone: string;
  items: NavItem[];
}) {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div>
          <p className={styles.brand}>{brand}</p>
          <p className={styles.tagline}>{tagline}</p>
        </div>
        <nav aria-label="Footer">
          <ul className={styles.links}>
            {items.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <p className={styles.contact}>
          {locale}
          <br />
          <a href={`mailto:${email}`}>{email}</a>
          <br />
          <a href={`tel:${phone.replace(/\s/g, "")}`}>{phone}</a>
        </p>
      </div>
    </footer>
  );
}
