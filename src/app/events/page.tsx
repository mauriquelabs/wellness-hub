import { Suspense } from "react";
import {
  CatalogueEmpty,
  CatalogueMore,
  CataloguePage,
} from "@/components/catalogue/CataloguePage";
import catalogue from "@/components/catalogue/CataloguePage.module.css";
import { EventCard } from "@/components/ui/EventCard";
import { StubPage } from "@/components/ui/StubPage";
import { stubs } from "@/content/stubs";
import { listEvents } from "@/lib/api/catalogue";
import { eventToCard } from "@/lib/events";
import { firstParam, hrefWithQuery } from "@/lib/search-params";

export const metadata = { title: stubs.events.title };

export default function EventsPage({ searchParams }: PageProps<"/events">) {
  return (
    <Suspense fallback={<StubPage title={stubs.events.title} lede={stubs.events.lede} />}>
      <EventsResults searchParams={searchParams} />
    </Suspense>
  );
}

export async function EventsResults({
  searchParams,
}: {
  searchParams: PageProps<"/events">["searchParams"];
}) {
  const params = await searchParams;
  const cursor = firstParam(params.cursor);
  const result = await listEvents({ cursor, limit: 20 });

  if (!result) {
    return <StubPage title={stubs.events.title} lede={stubs.events.lede} />;
  }

  return (
    <CataloguePage title={stubs.events.title} lede={stubs.events.lede}>
      {result.data.length === 0 ? (
        <CatalogueEmpty>No published events just now.</CatalogueEmpty>
      ) : (
        <div className={catalogue.grid}>
          {result.data.map((event) => (
            <EventCard key={event.id} {...eventToCard(event)} />
          ))}
        </div>
      )}
      {result.meta.has_more && result.meta.next_cursor ? (
        <CatalogueMore
          href={hrefWithQuery("/events", { cursor: result.meta.next_cursor })}
        />
      ) : null}
    </CataloguePage>
  );
}
