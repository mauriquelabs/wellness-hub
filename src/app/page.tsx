import Image from "next/image";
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
        brand={site.name}
        lines={home.heroLines}
        lede={home.heroLede}
        imageSrc={home.heroImage.src}
        imageAlt={home.heroImage.alt}
        photoCredit={home.photoCredit}
        appCta={home.appCta}
        appHref={site.appUrl}
        bookCta={home.bookCta}
        bookHref={home.bookHref}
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
              <Image
                className={styles.pillarPhoto}
                src={pillar.image}
                alt=""
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 960px) 50vw, 33vw"
              />
              <div className={styles.pillarShade} />
              <div className={styles.pillarCopy}>
                <p className={styles.pillarName}>{pillar.name}</p>
                <p>{pillar.text}</p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <section className={styles.joinSection} id="join" aria-labelledby="join-title">
        <Image
          className={styles.joinPhoto}
          src={home.join.image}
          alt=""
          fill
          sizes="100vw"
        />
        <div className={styles.joinShade} />
        <div className={styles.join}>
          <h2 id="join-title">{home.join.title}</h2>
          <p>{home.join.body}</p>
          <Button href={home.join.href} variant="light">
            {home.join.cta}
          </Button>
        </div>
      </section>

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
  // Empty staging catalogues are truthy arrays/pages — keep static home copy.
  const cards =
    events && events.data.length > 0
      ? events.data.map(eventToCard)
      : home.upcoming.events;
  return <EventGrid events={cards} />;
}

export async function Partners() {
  await connection();
  const partners = await listPartners();
  const fromApi: Logo[] = partners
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
    : [];

  // Fall back when the API is unset, fails, or returns an empty published set.
  const logos = fromApi.length > 0 ? fromApi : home.partners.items;

  return <LogoRow items={logos} />;
}
