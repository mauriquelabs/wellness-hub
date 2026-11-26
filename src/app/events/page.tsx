import Link from "next/link";
import { Suspense } from "react";
import { PageIntro } from "@/components/catalogue/PageIntro";
import { PageShell } from "@/components/layout/PageShell";
import { EventCard } from "@/components/ui/EventCard";
import { CatalogueLoading } from "@/components/catalogue/CatalogueLoading";
import { StubPage } from "@/components/ui/StubPage";
import { stubs } from "@/content/stubs";
import { listEvents } from "@/lib/api/catalogue";
import { eventToCard } from "@/lib/events";
import { firstParam, hrefWithQuery } from "@/lib/params";
import catalogue from "@/components/catalogue/catalogue.module.css";
import homeStyles from "../page.module.css";

export const metadata = { title: stubs.events.title };

async function EventsList({
  searchParams,
}: {
  searchParams: PageProps<"/events">["searchParams"];
}) {
  const params = await searchParams;
  const cursor = firstParam(params.cursor);
  const result = await listEvents({ cursor, limit: 20 });

  if (result.status === "unavailable") {
    return <StubPage title={stubs.events.title} lede={stubs.events.lede} />;
  }

  return (
    <main>
      <PageShell>
        <PageIntro title={stubs.events.title} lede={stubs.events.lede} />
        {result.data.length === 0 ? (
          <p className={catalogue.empty}>No published events right now.</p>
        ) : (
          <div className={`${homeStyles.eventGrid} ${catalogue.list}`}>
            {result.data.map((event) => (
              <EventCard key={event.id} {...eventToCard(event)} />
            ))}
          </div>
        )}
        {result.meta?.has_more && result.meta.next_cursor ? (
          <p>
            <Link
              className={catalogue.more}
              href={hrefWithQuery("/events", { cursor: result.meta.next_cursor })}
            >
              More
            </Link>
          </p>
        ) : null}
      </PageShell>
    </main>
  );
}

export default function EventsPage({ searchParams }: PageProps<"/events">) {
  return (
    <Suspense fallback={<CatalogueLoading title={stubs.events.title} lede={stubs.events.lede} />}>
      <EventsList searchParams={searchParams} />
    </Suspense>
  );
}
