"use client";

import { useEffect, useState } from "react";
import AdminGuard from "@/components/AdminGuard";
import { createClient } from "@/lib/supabase/client";

const supabase = createClient();

const settingFields = [
  {
    key: "company_name",
    label: "Company Name",
    description: "The official company name.",
  },
  {
    key: "company_description",
    label: "Company Description",
    description: "A short description of MAETHOR.",
  },
  {
    key: "contact_email",
    label: "Contact Email",
    description: "The email address customers can contact.",
  },
  {
    key: "linkedin_url",
    label: "LinkedIn URL",
    description: "Your company's LinkedIn page.",
  },
  {
    key: "instagram_url",
    label: "Instagram URL",
    description: "Your company's Instagram page.",
  },
  {
    key: "facebook_url",
    label: "Facebook URL",
    description: "Your company's Facebook page.",
  },
  {
    key: "tiktok_url",
    label: "TikTok URL",
    description: "Your company's TikTok page.",
  },
  {
    key: "meta_title",
    label: "SEO Meta Title",
    description: "The default title shown in search results.",
  },
  {
    key: "meta_description",
    label: "Default SEO Meta Description",
    description: "The fallback description for pages without custom SEO settings.",
  },
  {
    key: "home_meta_title",
    label: "Homepage Meta Title",
    description: "SEO title for the homepage. Recommended: up to 60 characters.",
  },
  {
    key: "home_meta_description",
    label: "Homepage Meta Description",
    description: "SEO description for the homepage. Recommended: up to 160 characters.",
  },
  {
    key: "about_meta_title",
    label: "About Page Meta Title",
    description: "SEO title for the About page.",
  },
  {
    key: "about_meta_description",
    label: "About Page Meta Description",
    description: "SEO description for the About page.",
  },
  {
    key: "services_meta_title",
    label: "Services Page Meta Title",
    description: "SEO title for the Services page.",
  },
  {
    key: "services_meta_description",
    label: "Services Page Meta Description",
    description: "SEO description for the Services page.",
  },
  {
    key: "solutions_meta_title",
    label: "Solutions Page Meta Title",
    description: "SEO title for the Solutions page.",
  },
  {
    key: "solutions_meta_description",
    label: "Solutions Page Meta Description",
    description: "SEO description for the Solutions page.",
  },
  {
    key: "contact_meta_title",
    label: "Contact Page Meta Title",
    description: "SEO title for the Contact page.",
  },
  {
    key: "contact_meta_description",
    label: "Contact Page Meta Description",
    description: "SEO description for the Contact page.",
  },
  {
    key: "blog_meta_title",
    label: "Blog Page Meta Title",
    description: "SEO title for the Blog listing page.",
  },
  {
    key: "blog_meta_description",
    label: "Blog Page Meta Description",
    description: "SEO description for the Blog listing page.",
  },
] as const;

type SettingKey = (typeof settingFields)[number]["key"];
type Settings = Record<SettingKey, string>;

const initialSettings: Settings = {
  company_name: "MAETHOR",
  company_description: "Intelligent Digital Solutions",
  contact_email: "maethor4ai@gmail.com",
  linkedin_url: "",
  instagram_url: "",
  facebook_url: "",
  tiktok_url: "",
  meta_title: "MAETHOR | Intelligent Digital Solutions",
  meta_description:
    "MAETHOR helps businesses grow through AI automation, intelligent digital systems, web development, and SEO.",
  home_meta_title: "MAETHOR | Intelligent Digital Solutions",
  home_meta_description:
    "MAETHOR helps businesses grow through AI automation, intelligent digital systems, web development, and SEO.",
  about_meta_title: "About MAETHOR | Intelligent Digital Solutions",
  about_meta_description:
    "Discover MAETHOR's approach to strategy, intelligent technology, AI systems, and digital solutions designed to help businesses grow.",
  services_meta_title: "Our Services | MAETHOR",
  services_meta_description:
    "Explore MAETHOR's AI automation, AI agents, GTM engineering, web development, SEO, AI video, and content strategy services.",
  solutions_meta_title: "Business Solutions | MAETHOR",
  solutions_meta_description:
    "Discover intelligent digital solutions from MAETHOR to streamline operations, generate leads, and support business growth.",
  contact_meta_title: "Contact MAETHOR | Let's Talk",
  contact_meta_description:
    "Get in touch with MAETHOR to discuss AI automation, intelligent systems, web development, SEO, and your business goals.",
  blog_meta_title: "Insights | MAETHOR",
  blog_meta_description:
    "Explore insights from MAETHOR on AI, technology, business growth, automation, SEO, and digital strategy.",
};

export default function SettingsPage() {
  const [settings, setSettings] = useState<Settings>(initialSettings);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadSettings() {
      const { data, error } = await supabase
        .from("site_settings")
        .select("setting_key, setting_value");

      if (error) {
        setError(error.message);
        setLoading(false);
        return;
      }

      if (data) {
        const loaded = { ...initialSettings };

        data.forEach((item) => {
          if (item.setting_key in loaded) {
            loaded[item.setting_key as SettingKey] =
              item.setting_value ?? "";
          }
        });

        setSettings(loaded);
      }

      setLoading(false);
    }

    loadSettings();
  }, []);

  function updateSetting(key: SettingKey, value: string) {
    setSettings((current) => ({
      ...current,
      [key]: value,
    }));
    setMessage("");
    setError("");
  }

  async function saveSettings() {
  setSaving(true);
  setMessage("");
  setError("");

  try {
    for (const field of settingFields) {
      const { error } = await supabase
        .from("site_settings")
        .update({
          setting_value: settings[field.key],
          updated_at: new Date().toISOString(),
        })
        .eq("setting_key", field.key);

      if (error) throw error;
    }

    setMessage("Settings saved successfully.");
  } catch (error) {
    setError(error instanceof Error ? error.message : "Failed to save settings.");
  } finally {
    setSaving(false);
  }
}

return (
    <AdminGuard>
      <main className="min-h-screen bg-[#F7F7F3] px-5 py-8 text-[#20221F] md:px-10">
        <div className="mx-auto max-w-4xl">
          <div className="mb-10">
            <p className="mb-2 text-xs tracking-[0.2em] text-[#8DAA22]">
              MAETHOR / ADMIN
            </p>
            <h1 className="text-3xl font-semibold">Site Settings</h1>
            <p className="mt-2 text-sm text-[#777B70]">
              Manage your company information, contact details, social links,
              and SEO defaults.
            </p>
          </div>

          {loading ? (
            <p className="text-sm text-[#777B70]">Loading settings...</p>
          ) : (
            <div className="space-y-5">
              {settingFields.map((field) => (
                <div
                  key={field.key}
                  className="rounded-xl border border-[#20221F]/10 bg-white p-5"
                >
                  <label
                    htmlFor={field.key}
                    className="mb-1 block text-sm font-semibold"
                  >
                    {field.label}
                  </label>

                  <p className="mb-3 text-xs text-[#777B70]">
                    {field.description}
                  </p>

                  {field.key.endsWith("meta_description") ||
                  field.key === "company_description" ? (
                    <textarea
                      id={field.key}
                      value={settings[field.key]}
                      onChange={(e) =>
                        updateSetting(field.key, e.target.value)
                      }
                      rows={3}
                      className="w-full rounded-lg border border-[#20221F]/15 bg-[#FAFAF8] px-4 py-3 text-sm outline-none focus:border-[#8DAA22]"
                    />
                  ) : (
                    <input
                      id={field.key}
                      type="text"
                      value={settings[field.key]}
                      onChange={(e) =>
                        updateSetting(field.key, e.target.value)
                      }
                      className="w-full rounded-lg border border-[#20221F]/15 bg-[#FAFAF8] px-4 py-3 text-sm outline-none focus:border-[#8DAA22]"
                    />
                  )}
                </div>
              ))}

              {error && (
                <p className="rounded-lg bg-red-50 p-4 text-sm text-red-700">
                  {error}
                </p>
              )}

              {message && (
                <p className="rounded-lg bg-green-50 p-4 text-sm text-green-700">
                  {message}
                </p>
              )}

              <button
                type="button"
                onClick={saveSettings}
                disabled={saving}
                className="rounded-lg bg-[#20221F] px-7 py-3 text-sm font-medium text-white transition hover:bg-[#8DAA22] disabled:opacity-50"
              >
                {saving ? "Saving..." : "Save Settings"}
              </button>
            </div>
          )}
        </div>
      </main>
    </AdminGuard>
  );
}
