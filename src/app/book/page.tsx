import { StubPage } from "@/components/ui/StubPage";
import { stubs } from "@/content/stubs";

export const metadata = { title: stubs.book.title };

export default function BookPage() {
  return <StubPage title={stubs.book.title} lede={stubs.book.lede} />;
}
