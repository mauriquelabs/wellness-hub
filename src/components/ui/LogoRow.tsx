import Image from "next/image";
import styles from "./LogoRow.module.css";

export type Logo = {
  name: string;
  src: string;
};

export function LogoRow({ items }: { readonly items: readonly Logo[] }) {
  return (
    <ul className={styles.row}>
      {items.map((item) => (
        <li className={styles.item} key={item.name}>
          <Image
            src={item.src}
            alt={item.name}
            width={200}
            height={80}
            className={styles.image}
          />
        </li>
      ))}
    </ul>
  );
}
