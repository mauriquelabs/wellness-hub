import { StubPage } from "@/components/ui/StubPage";
import { stubs } from "@/content/stubs";

export const metadata = { title: stubs.contact.title };

export default function ContactPage() {
  return <StubPage title={stubs.contact.title} lede={stubs.contact.lede} />;
}
