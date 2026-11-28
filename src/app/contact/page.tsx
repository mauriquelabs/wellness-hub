import { CataloguePage } from "@/components/catalogue/CataloguePage";
import { ContactForm } from "@/components/contact/ContactForm";
import { stubs } from "@/content/stubs";

export const metadata = { title: stubs.contact.title };

export default function ContactPage() {
  return (
    <CataloguePage title={stubs.contact.title} lede={stubs.contact.lede}>
      <ContactForm />
    </CataloguePage>
  );
}
