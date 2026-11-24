import Image from "next/image";
import styles from "./LogoRow.module.css";

export type Logo = {
  name: string;
  src: string;
  href?: string | null;
};

function isRemote(src: string) {
  return src.startsWith("http://") || src.startsWith("https://");
}

function LogoImage({ item }: { item: Logo }) {
  if (isRemote(item.src)) {
    return (
      // Partner logos from the API may be SVG.
      // eslint-disable-next-line @next/next/no-img-element
      <img src={item.src} alt={item.name} className={styles.image} />
    );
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
            <a href={item.href} rel="noreferrer noopener">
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
