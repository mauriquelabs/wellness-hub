import Image from "next/image";
import styles from "./BrandLockup.module.css";

export function BrandLockup({
  name,
  lotusSrc,
  wordmarkSrc,
  lifestyleSrc,
}: {
  name: string;
  lotusSrc: string;
  wordmarkSrc: string;
  lifestyleSrc: string;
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
      <span className={styles.type}>
        <Image
          src={wordmarkSrc}
          alt={name}
          width={440}
          height={48}
          className={styles.wordmark}
          unoptimized
          priority
        />
        <Image
          src={lifestyleSrc}
          alt=""
          width={440}
          height={82}
          className={styles.lifestyle}
          unoptimized
          priority
        />
      </span>
    </div>
  );
}
