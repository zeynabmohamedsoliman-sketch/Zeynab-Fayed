import { getPageMetadata } from "@/lib/seo";
import ContactClient from "./ContactClient";

export async function generateMetadata() {
  "use cache";

  return getPageMetadata("contact", {
    title: "Contact MAETHOR | Let's Talk",
    description:
      "Get in touch with MAETHOR to discuss AI automation, intelligent systems, web development, SEO, and your business goals.",
  });
}

export default function ContactPage() {
  return <ContactClient />;
}
