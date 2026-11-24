import { StubPage } from "@/components/ui/StubPage";
import { stubs } from "@/content/stubs";

export const metadata = { title: stubs.magazine.title };

export default function MagazinePage() {
  return <StubPage title={stubs.magazine.title} lede={stubs.magazine.lede} />;
}
