import { Suspense } from "react";
import Link from "next/link";
import { BrandLockup } from "@/components/brand/BrandLockup";
import type { NavItem } from "@/content/site";
import { SiteNav, SiteNavFallback } from "./SiteNav";
import styles from "./SiteHeader.module.css";

export function SiteHeader({
  brand,
  lotusSrc,
  wordmarkSrc,
  lifestyleSrc,
  items,
}: {
  brand: string;
  lotusSrc: string;
  wordmarkSrc: string;
  lifestyleSrc: string;
  items: NavItem[];
}) {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link className={styles.brand} href="/">
          <BrandLockup
            name={brand}
            lotusSrc={lotusSrc}
            wordmarkSrc={wordmarkSrc}
            lifestyleSrc={lifestyleSrc}
          />
        </Link>
        <Suspense fallback={<SiteNavFallback items={items} />}>
          <SiteNav items={items} />
        </Suspense>
      </div>
    </header>
  );
}
