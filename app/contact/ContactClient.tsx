"use client";

import { useState, type FormEvent } from "react";
import { createClient } from "@/lib/supabase/client";

const supabase = createClient();

export default function ContactClient() {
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
      setMessage("Thank you! Your inquiry has been received. We'll be in touch soon.");
    } catch (error) {
      console.error("Contact form error:", error);
      setSuccess(false);
      const details =
        error instanceof Error ? error.message : JSON.stringify(error);
      setMessage("Something went wrong. Please try again.");
    } finally {
      setSending(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#F7F7F2] text-[#20221F]">
      <section className="mx-auto max-w-7xl px-6 pb-16 pt-24">
        <p className="mb-6 text-xs font-semibold uppercase tracking-[0.25em] text-[#8DAA22]">
          Contact MAETHOR
        </p>

        <h1 className="max-w-4xl text-5xl font-semibold leading-tight tracking-tight md:text-7xl">
          Let's build what comes next.
        </h1>

        <p className="mt-8 max-w-2xl text-lg leading-8 text-[#686B64]">
          Tell us about your business, your challenges, and what you want to achieve.
          Let's create something meaningful together.
        </p>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-6 pb-28 md:grid-cols-5">
        <div className="md:col-span-2">
          <h2 className="text-3xl font-semibold">Start a conversation.</h2>

          <p className="mt-5 leading-8 text-[#686B64]">
            Whether you need intelligent automation, AI solutions,
            web development, or a digital growth strategy,
            we're ready to hear about your project.
          </p>

          <div className="mt-10 border-t border-[#E4E5DD] pt-6">
            <p className="text-xs uppercase tracking-[0.2em] text-[#8DAA22]">
              Email
            </p>
            <a
              href="mailto:maethor4ai@gmail.com"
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
              Full Name *
              <input
                required
                type="text"
                name="name"
                placeholder="Your name"
                className="mt-2 w-full rounded-xl border border-[#E4E5DD] bg-[#F7F7F2] px-4 py-3 font-normal outline-none focus:border-[#8DAA22]"
              />
            </label>

            <label className="text-sm font-medium">
              Business Email *
              <input
                required
                type="email"
                name="email"
                placeholder="you@company.com"
                className="mt-2 w-full rounded-xl border border-[#E4E5DD] bg-[#F7F7F2] px-4 py-3 font-normal outline-none focus:border-[#8DAA22]"
              />
            </label>

            <label className="text-sm font-medium">
              Phone Number
              <input
                type="tel"
                name="phone"
                placeholder="Your phone number"
                className="mt-2 w-full rounded-xl border border-[#E4E5DD] bg-[#F7F7F2] px-4 py-3 font-normal outline-none focus:border-[#8DAA22]"
              />
            </label>

            <label className="text-sm font-medium">
              Company
              <input
                type="text"
                name="company"
                placeholder="Your company"
                className="mt-2 w-full rounded-xl border border-[#E4E5DD] bg-[#F7F7F2] px-4 py-3 font-normal outline-none focus:border-[#8DAA22]"
              />
            </label>

            <label className="text-sm font-medium sm:col-span-2">
              Service Required *
              <select
                required
                name="service"
                defaultValue=""
                className="mt-2 w-full rounded-xl border border-[#E4E5DD] bg-[#F7F7F2] px-4 py-3 font-normal outline-none focus:border-[#8DAA22]"
              >
                <option value="" disabled>Select a service</option>
                <option>AI Automation</option>
                <option>AI Agents</option>
                <option>GTM Engineering</option>
                <option>Web Development</option>
                <option>SEO</option>
                <option>Content Strategy</option>
                <option>AI Video</option>
                <option>Other</option>
              </select>
            </label>

            <label className="text-sm font-medium sm:col-span-2">
              Tell Us About Your Project *
              <textarea
                required
                name="message"
                rows={6}
                placeholder="Share your goals, challenges, or project details..."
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
                  Thank you for reaching out! ✨
                </h3>
                <p className="mt-4 text-sm leading-7 text-[#686B64]">
                  Your ideas deserve to become reality. We'll be in touch soon.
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
            {sending ? "Sending..." : "Send Inquiry"}
          </button>

          <p className="mt-5 text-xs leading-6 text-[#8B8E85]">
            Your information will be used only to respond to your inquiry.
          </p>
        </form>
      </section>
    </main>
  );
}
