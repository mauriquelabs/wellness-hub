import Link from "next/link";
import { Hero } from "@/components/home/Hero";
import { NewsletterForm } from "@/components/home/NewsletterForm";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { home } from "@/content/home";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main>
      <Hero
        lines={home.heroLines}
        lede={home.heroLede}
        imageSrc={home.heroImage.src}
        imageAlt={home.heroImage.alt}
        photoCredit={home.photoCredit}
        primaryCta={home.primaryCta}
        primaryHref={home.primaryHref}
        secondaryCta={home.secondaryCta}
        secondaryHref={home.secondaryHref}
        secondaryExternal={home.secondaryExternal}
      />

      <Section id="archive-teaser" tone="mist">
        <div className={styles.archiveTeaser}>
          <div>
            <h2>{home.archive.title}</h2>
            <p>{home.archive.body}</p>
          </div>
          <Button href={home.archive.href}>{home.archive.cta}</Button>
        </div>
      </Section>

      <Section id="newsletter">
        <NewsletterForm
          title={home.newsletter.title}
          body={home.newsletter.body}
          submit={home.newsletter.submit}
          success={home.newsletter.success}
        />
      </Section>

      <p className={styles.skipNote}>
        Looking for events or the directory?{" "}
        <Link href="/events">Events</Link>
        {" · "}
        <Link href="/directory">Directory</Link>
        {" · "}
        <Link href="/pass">Pass</Link>
      </p>
    </main>
  );
}
