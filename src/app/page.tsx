import { Suspense } from "react";
import { connection } from "next/server";
import { Hero } from "@/components/home/Hero";
import { NewsletterForm } from "@/components/home/NewsletterForm";
import { Button } from "@/components/ui/Button";
import { EventCard } from "@/components/ui/EventCard";
import { LogoRow, type Logo } from "@/components/ui/LogoRow";
import { Section } from "@/components/ui/Section";
import { home, type HomeEvent } from "@/content/home";
import { site } from "@/content/site";
import { listPartners, listUpcomingEvents } from "@/lib/api/catalogue";
import { eventToCard } from "@/lib/events";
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
        <Suspense fallback={<EventGrid events={home.upcoming.events} />}>
          <UpcomingEvents />
        </Suspense>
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
        <Suspense fallback={<LogoRow items={home.partners.items} />}>
          <Partners />
        </Suspense>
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

export function EventGrid({ events }: { events: readonly HomeEvent[] }) {
  if (events.length === 0) {
    return <p>No upcoming events just now.</p>;
  }

  return (
    <div className={styles.eventGrid}>
      {events.map((event) => (
        <EventCard key={event.href + event.title} {...event} />
      ))}
    </div>
  );
}

export async function UpcomingEvents() {
  await connection();
  const events = await listUpcomingEvents(4);
  const cards = events ? events.data.map(eventToCard) : home.upcoming.events;
  return <EventGrid events={cards} />;
}

export async function Partners() {
  await connection();
  const partners = await listPartners();
  const logos: Logo[] = partners
    ? [...partners]
        .sort((a, b) => a.sort_order - b.sort_order)
        .flatMap((partner) => {
          const src = partner.logo?.url;
          if (!src) return [];
          return [
            {
              name: partner.name,
              src,
              href: partner.url,
              remote: true,
            },
          ];
        })
    : home.partners.items;

  if (logos.length === 0) {
    return <p>Partner logos will appear here.</p>;
  }

  return <LogoRow items={logos} />;
}
