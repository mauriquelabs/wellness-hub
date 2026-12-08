import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import type { NavItem } from "@/content/site";
import { SiteNav, SiteNavFallback } from "./SiteNav";
import styles from "./SiteHeader.module.css";

export function SiteHeader({
  brand,
  lotusSrc,
  wordmarkSrc,
  items,
}: {
  brand: string;
  lotusSrc: string;
  wordmarkSrc: string;
  items: NavItem[];
}) {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link className={styles.lotus} href="/" aria-label={brand}>
          <Image
            src={lotusSrc}
            alt=""
            width={256}
            height={150}
            className={styles.lotusImage}
            unoptimized
            priority
          />
        </Link>
        <Link className={styles.wordmark} href="/">
          <Image
            src={wordmarkSrc}
            alt={brand}
            width={440}
            height={48}
            className={styles.wordmarkImage}
            unoptimized
            priority
          />
        </Link>
        <Suspense fallback={<SiteNavFallback items={items} />}>
          <SiteNav items={items} />
        </Suspense>
      </div>
    </header>
  );
}
