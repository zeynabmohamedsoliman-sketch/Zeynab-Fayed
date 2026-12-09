"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTiktok,
} from "react-icons/fa";

const supabase = createClient();

const socialPlatforms = [
  { key: "linkedin_url", label: "LinkedIn" },
  { key: "instagram_url", label: "Instagram" },
  { key: "facebook_url", label: "Facebook" },
  { key: "tiktok_url", label: "TikTok" },
];

function SocialIcon({ platform }: { platform: string }) {
  const iconClass = "h-[22px] w-[22px]";

  switch (platform) {
    case "linkedin_url":
      return <FaLinkedinIn className={iconClass} color="#0A66C2" />;
    case "instagram_url":
      return <FaInstagram className={iconClass} color="#E4405F" />;
    case "facebook_url":
      return <FaFacebookF className={iconClass} color="#1877F2" />;
    case "tiktok_url":
      return <FaTiktok className={iconClass} color="#000000" />;
    default:
      return null;
  }
}

export default function Footer() {
  const pathname = usePathname();
  const isArabic = pathname.startsWith("/ar");

  const [socialLinks, setSocialLinks] = useState<Record<string, string>>({});
  const [currentYear, setCurrentYear] = useState<number | null>(null);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());

    async function loadSocialLinks() {
      const { data } = await supabase
        .from("site_settings")
        .select("setting_key, setting_value")
        .in(
          "setting_key",
          socialPlatforms.map((item) => item.key)
        );


      const links: Record<string, string> = {};

      data?.forEach((item) => {
        if (item.setting_value?.trim()) {
          links[item.setting_key] = item.setting_value.trim();
        }
      });

      setSocialLinks(links);
    }

    loadSocialLinks();
  }, []);

  const links = isArabic
    ? [
        { href: "/ar/about", label: "من نحن" },
        { href: "/ar/services", label: "خدماتنا" },
        { href: "/ar/solutions", label: "حلولنا" },
        { href: "/ar/blog", label: "المدونة" },
        { href: "/ar/contact", label: "تواصل معنا" },
      ]
    : [
        { href: "/about", label: "About" },
        { href: "/services", label: "Services" },
        { href: "/solutions", label: "Solutions" },
        { href: "/blog", label: "Blog" },
        { href: "/contact", label: "Contact" },
      ];

  return (
    <footer
      dir={isArabic ? "rtl" : "ltr"}
      className="border-t border-[#E4E5DD] bg-[#F7F7F2] px-6 py-14 text-[#20221F]"
    >
      <div
        className={`mx-auto grid max-w-7xl gap-12 md:grid-cols-3 ${
          isArabic ? "text-right" : "text-left"
        }`}
      >
        <div>
          <Link
            href={isArabic ? "/ar" : "/"}
            className="text-2xl font-bold tracking-tight"
            dir="ltr"
          >
            MAETHOR<span className="text-[#B6D83C]">.</span>
          </Link>

          <p className="mt-5 max-w-xs text-sm leading-7 text-[#777B70]">
            {isArabic
              ? "حلول رقمية ذكية تُبنى بهدف واضح. تكنولوجيا تساعد أعمالك على التطور والتقدم."
              : "Intelligent digital solutions. Built with purpose. Technology designed to move businesses forward."}
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold">
            {isArabic ? "استكشف" : "Explore"}
          </h3>

          <div className="mt-5 flex flex-col gap-3 text-sm text-[#777B70]">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition hover:text-[#8DAA22]"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold">
            {isArabic ? "لنبدأ الحديث" : "Start a conversation"}
          </h3>

          <p className="mt-5 text-sm leading-7 text-[#777B70]">
            {isArabic
              ? "هل لديك مشروع أو فكرة؟ دعنا نبني شيئًا يصنع فرقًا حقيقيًا."
              : "Have a project in mind? Let's build something meaningful."}
          </p>

          <a
            href="mailto:maethor4ai@gmail.com"
            dir="ltr"
            className={`mt-4 inline-block text-sm font-medium hover:text-[#8DAA22] ${
              isArabic ? "text-right" : "text-left"
            }`}
          >
            maethor4ai@gmail.com ↗
          </a>

          {socialPlatforms.some((item) => socialLinks[item.key]) && (
            <div
              aria-label={isArabic ? "روابط التواصل الاجتماعي" : "Social media links"}
              className="mt-6 flex flex-wrap gap-x-5 gap-y-3 text-sm text-[#777B70]"
              dir="ltr"
            >
              {socialPlatforms.map((item) =>
                socialLinks[item.key] ? (
                  <a
                    key={item.key}
                    href={socialLinks[item.key]}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.label}
                    title={item.label}
                    className="transition hover:text-[#8DAA22]"
                  >
                    <SocialIcon platform={item.key} />
                  </a>
                ) : null
              )}
            </div>
          )}
        </div>
      </div>

      <div
        className={`mx-auto mt-12 flex max-w-7xl flex-col justify-between gap-4 border-t border-[#E4E5DD] pt-6 text-xs text-[#999C93] sm:flex-row ${
          isArabic ? "text-right" : "text-left"
        }`}
      >
        <p dir="ltr" className={isArabic ? "text-right" : "text-left"}>
          © {currentYear ?? ""} MAETHOR.{" "}
          {isArabic ? "جميع الحقوق محفوظة." : "All rights reserved."}
        </p>

        <p className="text-xs text-[#999C93]">
          {isArabic ? "نبني بهدف واضح." : "Built with purpose."}
        </p>
      </div>
    </footer>
  );
}
