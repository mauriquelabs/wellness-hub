import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { site } from "@/content/site";

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <SiteHeader
        brand={site.name}
        lotusSrc={site.lotus}
        wordmarkSrc={site.wordmark}
        lifestyleSrc={site.lifestyleMark}
        items={site.nav}
      />
      {children}
      <SiteFooter
        brand={site.name}
        tagline={site.tagline}
        locale={site.locale}
        email={site.email}
        phone={site.phone}
        items={site.nav}
      />
    </>
  );
}
