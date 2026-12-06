"use client";

import { useState, type FormEvent } from "react";
import { createClient } from "@/lib/supabase/client";

const supabase = createClient();

export default function ArabicContactClient() {
  const [sending, setSending] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const data = new FormData(form);

    setSending(true);
    setMessage("");
    setSuccess(false);

    try {
      const { error } = await supabase.from("leads").insert({
        name: String(data.get("name") || "").trim(),
        email: String(data.get("email") || "").trim(),
        phone: String(data.get("phone") || "").trim(),
        company: String(data.get("company") || "").trim(),
        service: String(data.get("service") || ""),
        message: String(data.get("message") || "").trim(),
      });

      if (error) throw error;

      form.reset();
      setSuccess(true);
      setMessage("شكرًا لتواصلك معنا. استلمنا طلبك وسنتواصل معك قريبًا.");
    } catch {
      setMessage("حدث خطأ أثناء إرسال طلبك. من فضلك حاول مرة أخرى.");
    } finally {
      setSending(false);
    }
  }

  return (
    <main dir="rtl" lang="ar" className="min-h-screen bg-[#F7F7F2] text-[#20221F]">
      <section className="mx-auto max-w-7xl px-6 pb-16 pt-24">
        <p className="mb-6 text-xs font-semibold tracking-[0.25em] text-[#8DAA22]">
          تواصل مع MAETHOR
        </p>

        <h1 className="max-w-4xl text-5xl font-semibold leading-tight tracking-tight md:text-7xl">
          لنبدأ ببناء ما هو قادم.
        </h1>

        <p className="mt-8 max-w-2xl text-lg leading-8 text-[#686B64]">
          أخبرنا عن أعمالك والتحديات التي تواجهها وما تطمح إلى تحقيقه.
          لنبنِ معًا شيئًا يصنع فرقًا حقيقيًا.
        </p>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-6 pb-28 md:grid-cols-5">
        <div className="md:col-span-2">
          <h2 className="text-3xl font-semibold">لنبدأ حوارًا.</h2>

          <p className="mt-5 leading-8 text-[#686B64]">
            سواء كنت تحتاج إلى الأتمتة الذكية أو حلول الذكاء الاصطناعي
            أو تطوير المواقع أو استراتيجية للنمو الرقمي، نحن هنا للاستماع
            إلى احتياجاتك.
          </p>

          <div className="mt-10 border-t border-[#E4E5DD] pt-6">
            <p className="text-xs tracking-[0.2em] text-[#8DAA22]">
              البريد الإلكتروني
            </p>
            <a
              href="mailto:maethor4ai@gmail.com"
              dir="ltr"
              className="mt-3 inline-block text-lg font-medium hover:text-[#8DAA22]"
            >
              maethor4ai@gmail.com
            </a>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="relative overflow-hidden rounded-2xl border border-[#E4E5DD] bg-white p-8 md:col-span-3"
        >
          <div className="grid gap-6 sm:grid-cols-2">
            <label className="text-sm font-medium">
              الاسم بالكامل *
              <input
                required
                type="text"
                name="name"
                placeholder="اكتب اسمك"
                className="mt-2 w-full rounded-xl border border-[#E4E5DD] bg-[#F7F7F2] px-4 py-3 font-normal outline-none focus:border-[#8DAA22]"
              />
            </label>

            <label className="text-sm font-medium">
              البريد الإلكتروني *
              <input
                required
                type="email"
                name="email"
                placeholder="you@company.com"
                dir="ltr"
                className="mt-2 w-full rounded-xl border border-[#E4E5DD] bg-[#F7F7F2] px-4 py-3 text-left font-normal outline-none focus:border-[#8DAA22]"
              />
            </label>

            <label className="text-sm font-medium">
              رقم الهاتف
              <input
                type="tel"
                name="phone"
                placeholder="رقم هاتفك"
                dir="ltr"
                className="mt-2 w-full rounded-xl border border-[#E4E5DD] bg-[#F7F7F2] px-4 py-3 text-left font-normal outline-none focus:border-[#8DAA22]"
              />
            </label>

            <label className="text-sm font-medium">
              اسم الشركة
              <input
                type="text"
                name="company"
                placeholder="اسم شركتك"
                className="mt-2 w-full rounded-xl border border-[#E4E5DD] bg-[#F7F7F2] px-4 py-3 font-normal outline-none focus:border-[#8DAA22]"
              />
            </label>

            <label className="text-sm font-medium sm:col-span-2">
              الخدمة المطلوبة *
              <select
                required
                name="service"
                defaultValue=""
                className="mt-2 w-full rounded-xl border border-[#E4E5DD] bg-[#F7F7F2] px-4 py-3 font-normal outline-none focus:border-[#8DAA22]"
              >
                <option value="" disabled>اختر الخدمة</option>
                <option value="AI Automation">أتمتة الأعمال بالذكاء الاصطناعي</option>
                <option value="AI Agents">وكلاء الذكاء الاصطناعي</option>
                <option value="GTM Engineering">هندسة النمو والوصول للسوق (GTM)</option>
                <option value="Web Development">تطوير المواقع</option>
                <option value="SEO">تحسين محركات البحث (SEO)</option>
                <option value="Content Strategy">استراتيجية المحتوى</option>
                <option value="AI Video">إنتاج الفيديو بالذكاء الاصطناعي</option>
                <option value="Other">خدمة أخرى</option>
              </select>
            </label>

            <label className="text-sm font-medium sm:col-span-2">
              أخبرنا عن مشروعك *
              <textarea
                required
                name="message"
                rows={6}
                placeholder="شاركنا أهدافك أو التحديات التي تواجهك أو تفاصيل مشروعك..."
                className="mt-2 w-full resize-y rounded-xl border border-[#E4E5DD] bg-[#F7F7F2] px-4 py-3 font-normal outline-none focus:border-[#8DAA22]"
              />
            </label>
          </div>

          {success && (
            <div className="absolute inset-0 z-20 flex items-center justify-center bg-white/65 p-6 backdrop-blur-md">
              <div className="w-full max-w-md rounded-3xl border border-white/80 bg-white/90 px-8 py-10 text-center shadow-2xl">
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#F1F6DF] text-3xl text-[#8DAA22]">
                  ✓
                </div>
                <h3 className="text-2xl font-semibold tracking-tight text-[#20221F]">
                  شكرًا لثقتك بنا! ✨
                </h3>
                <p className="mt-4 text-sm leading-7 text-[#686B64]">
                  أفكارك تستحق أن تتحول إلى واقع. سنتواصل معك قريبًا.
                </p>
              </div>
            </div>
          )}

          {!success && message && (
            <p
              role="alert"
              aria-live="polite"
              className="mt-5 rounded-xl border border-[#EAD2CE] bg-[#FFF7F6] px-5 py-4 text-sm leading-6 text-[#A33B32]"
            >
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={sending}
            className="mt-7 rounded-full bg-[#20221F] px-8 py-4 text-sm font-semibold text-white transition hover:bg-[#8DAA22] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {sending ? "جارٍ الإرسال..." : "إرسال الطلب"}
          </button>

          <p className="mt-5 text-xs leading-6 text-[#8B8E85]">
            تُستخدم بياناتك فقط للرد على استفسارك والتواصل معك بشأن طلبك.
          </p>
        </form>
      </section>
    </main>
  );
}
