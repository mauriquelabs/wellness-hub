import { StubPage } from "@/components/ui/StubPage";
import { stubs } from "@/content/stubs";

export const metadata = { title: stubs.pass.title };

export default function PassPage() {
  return <StubPage title={stubs.pass.title} lede={stubs.pass.lede} />;
}
