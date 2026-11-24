import { Hero } from "@/components/home/Hero";
import { NewsletterForm } from "@/components/home/NewsletterForm";
import { Button } from "@/components/ui/Button";
import { EventCard } from "@/components/ui/EventCard";
import { LogoRow } from "@/components/ui/LogoRow";
import { Section } from "@/components/ui/Section";
import { home } from "@/content/home";
import { site } from "@/content/site";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main>
      <Hero
        lines={home.heroLines}
        photoCredit={home.photoCredit}
        appCta={home.appCta}
        appHref={site.appUrl}
        bookCta={home.bookCta}
        bookHref="/book"
      />

      <Section id="coming-up">
        <div className={styles.sectionHead}>
          <h2>{home.upcoming.title}</h2>
        </div>
        <div className={styles.eventGrid}>
          {home.upcoming.events.map((event) => (
            <EventCard key={event.title} {...event} />
          ))}
        </div>
      </Section>

      <Section tone="mist" id="pillars">
        <div className={styles.sectionHead}>
          <h2>{home.pillars.title}</h2>
        </div>
        <div className={styles.pillarGrid}>
          {home.pillars.items.map((pillar) => (
            <article className={styles.pillar} key={pillar.name}>
              <p className={styles.pillarName}>{pillar.name}</p>
              <p>{pillar.text}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="olive" id="join">
        <div className={styles.join}>
          <h2>{home.join.title}</h2>
          <p>{home.join.body}</p>
          <Button href={home.join.href} variant="light">
            {home.join.cta}
          </Button>
        </div>
      </Section>

      <Section id="partners">
        <p className={styles.partnerLabel}>{home.partners.title}</p>
        <LogoRow items={home.partners.items} />
      </Section>

      <Section tone="mist" id="newsletter">
        <NewsletterForm
          title={home.newsletter.title}
          body={home.newsletter.body}
          submit={home.newsletter.submit}
          success={home.newsletter.success}
        />
      </Section>
    </main>
  );
}
