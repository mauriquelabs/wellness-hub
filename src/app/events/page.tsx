import { StubPage } from "@/components/ui/StubPage";
import { stubs } from "@/content/stubs";

export const metadata = { title: stubs.events.title };

export default function EventsPage() {
  return <StubPage title={stubs.events.title} lede={stubs.events.lede} />;
}
