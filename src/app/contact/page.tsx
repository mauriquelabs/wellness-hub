import { PageIntro } from "@/components/catalogue/PageIntro";
import { ContactForm } from "@/components/forms/ContactForm";
import { PageShell } from "@/components/layout/PageShell";
import { stubs } from "@/content/stubs";

export const metadata = { title: stubs.contact.title };

export default function ContactPage() {
  return (
    <main>
      <PageShell>
        <PageIntro title={stubs.contact.title} lede={stubs.contact.lede} />
        <ContactForm />
      </PageShell>
    </main>
  );
}
