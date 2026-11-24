import { StubPage } from "@/components/ui/StubPage";
import { stubs } from "@/content/stubs";

export const metadata = { title: stubs.directory.title };

export default function DirectoryPage() {
  return <StubPage title={stubs.directory.title} lede={stubs.directory.lede} />;
}
