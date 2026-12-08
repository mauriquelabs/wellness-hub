import Image from "next/image";
import styles from "./BrandLockup.module.css";

export function BrandLockup({
  name,
  lotusSrc,
  wordmarkSrc,
}: {
  name: string;
  lotusSrc: string;
  wordmarkSrc: string;
}) {
  return (
    <div className={styles.lockup}>
      <Image
        src={lotusSrc}
        alt=""
        width={256}
        height={150}
        className={styles.lotus}
        unoptimized
        priority
      />
      <Image
        src={wordmarkSrc}
        alt={name}
        width={440}
        height={48}
        className={styles.wordmark}
        unoptimized
        priority
      />
    </div>
  );
}
