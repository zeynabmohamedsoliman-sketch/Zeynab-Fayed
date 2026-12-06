import ArabicContactClient from "./ContactClient";

export const instant = false;

export const metadata = {
  title: "تواصل معنا | MAETHOR",
  description:
    "تواصل مع MAETHOR لمناقشة الأتمتة الذكية وحلول الذكاء الاصطناعي وتطوير المواقع وتحسين محركات البحث وأهداف أعمالك.",
  alternates: { canonical: "/ar/contact" },
};

export default function ArabicContactPage() {
  return <ArabicContactClient />;
}
