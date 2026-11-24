import { StubPage } from "@/components/ui/StubPage";
import { stubs } from "@/content/stubs";

export const metadata = { title: stubs.shop.title };

export default function ShopPage() {
  return <StubPage title={stubs.shop.title} lede={stubs.shop.lede} />;
}
