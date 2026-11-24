import Link from "next/link";
import styles from "./CataloguePage.module.css";
import { hrefWithQuery } from "@/lib/search-params";

export function FilterBar({
  path,
  param,
  items,
  current,
  keep = {},
}: {
  path: string;
  param: string;
  items: { value?: string; label: string }[];
  current?: string;
  keep?: Record<string, string | undefined>;
}) {
  return (
    <nav className={styles.filters} aria-label="Filters">
      {items.map((item) => {
        const href = hrefWithQuery(path, { ...keep, [param]: item.value });
        const active = (item.value ?? "") === (current ?? "");
        return (
          <Link
            key={item.label}
            href={href}
            className={styles.filter}
            aria-current={active ? "page" : undefined}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
