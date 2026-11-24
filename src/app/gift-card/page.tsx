import { StubPage } from "@/components/ui/StubPage";
import { stubs } from "@/content/stubs";

export const metadata = { title: stubs.giftCard.title };

export default function GiftCardPage() {
  return <StubPage title={stubs.giftCard.title} lede={stubs.giftCard.lede} />;
}
