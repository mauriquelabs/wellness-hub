import Image from "next/image";
import { CoverImage } from "@/components/ui/CoverImage";
import styles from "./LogoRow.module.css";

export type Logo = {
  name: string;
  src: string;
  href?: string | null;
  remote?: boolean;
};

function LogoImage({ item }: { item: Logo }) {
  if (item.remote) {
    return <CoverImage src={item.src} alt={item.name} className={styles.image} />;
  }

  return (
    <Image
      src={item.src}
      alt={item.name}
      width={200}
      height={80}
      className={styles.image}
    />
  );
}

export function LogoRow({ items }: { readonly items: readonly Logo[] }) {
  return (
    <ul className={styles.row}>
      {items.map((item) => (
        <li className={styles.item} key={item.name}>
          {item.href ? (
            <a href={item.href} target="_blank" rel="noreferrer noopener">
              <LogoImage item={item} />
            </a>
          ) : (
            <LogoImage item={item} />
          )}
        </li>
      ))}
    </ul>
  );
}
