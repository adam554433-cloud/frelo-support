"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronLeft, Mail, Clock, CheckCircle } from "lucide-react";
import Header from "@/components/Header";

type FormState = "idle" | "submitting" | "success";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", topic: "", message: "" });
  const [state, setState] = useState<FormState>("idle");
  const [errors, setErrors] = useState<Partial<typeof form>>({});

  function validate() {
    const e: Partial<typeof form> = {};
    if (!form.name.trim()) e.name = "Please enter your name.";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = "Please enter a valid email.";
    if (!form.topic) e.topic = "Please select a topic.";
    if (!form.message.trim() || form.message.trim().length < 10) e.message = "Please describe your issue (at least 10 characters).";
    return e;
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    setErrors((er) => ({ ...er, [e.target.name]: undefined }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const e2 = validate();
    if (Object.keys(e2).length) { setErrors(e2); return; }
    setState("submitting");
    // Compose mailto — opens user's email client pre-filled
    const subject = encodeURIComponent(`[${form.topic}] ${form.name}`);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\nTopic: ${form.topic}\n\n${form.message}`);
    window.location.href = `mailto:support@tryfrelo.com?subject=${subject}&body=${body}`;
    setTimeout(() => setState("success"), 400);
  }

  return (
    <div className="min-h-screen bg-[#FFFAF3]">
      <Header />

      {/* Hero */}
      <section className="bg-[#1B0D02] px-5 py-14 text-center">
        <h1
          className="font-serif text-[#E5D5BF] text-5xl sm:text-6xl mb-4"
          style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1', lineHeight: 1.1 }}
        >
          Contact{" "}
          <span style={{
            background: "linear-gradient(160deg, #FFF79A 0%, #B9923B 55%, #9F7925 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            paddingBottom: "0.15em",
            display: "inline-block",
          }}>Support</span>
        </h1>
        <p className="text-[rgba(255,255,255,0.6)] text-[18px] max-w-sm mx-auto">
          We read every message and respond within 1 business day.
        </p>
      </section>

      <div className="max-w-2xl mx-auto px-5 py-12">

        {/* Back */}
        <Link href="/" className="inline-flex items-center gap-1.5 text-[#B9923B] text-[18px] font-semibold hover:underline mb-10">
          <ChevronLeft className="w-4 h-4" />
          Help Center
        </Link>

        {state === "success" ? (
          /* ── Success state ── */
          <div className="bg-white rounded-3xl border border-[rgba(185,146,59,0.2)] p-12 text-center shadow-sm">
            <div className="w-16 h-16 rounded-full bg-[rgba(185,146,59,0.1)] flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-8 h-8 text-[#B9923B]" />
            </div>
            <h2
              className="font-serif text-[#1B0D02] text-4xl mb-3"
              style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}
            >
              Message sent!
            </h2>
            <p className="text-[18px] text-[rgba(27,13,2,0.6)] mb-8 max-w-sm mx-auto">
              Your email client opened with your message pre-filled. We'll reply within 1 business day.
            </p>
            <Link href="/" className="fp-cta inline-flex !text-base !py-3 !px-8">
              Back to Help Center
            </Link>
          </div>
        ) : (
          /* ── Form ── */
          <div className="bg-white rounded-3xl border border-[rgba(185,146,59,0.15)] shadow-sm overflow-hidden">

            {/* Info strip */}
            <div className="bg-[#1B0D02] px-8 py-5 flex flex-col sm:flex-row gap-4 sm:gap-8">
              <div className="flex items-center gap-2.5 text-[rgba(255,255,255,0.75)] text-[18px]">
                <Mail className="w-4 h-4 text-[#B9923B] flex-shrink-0" />
                support@tryfrelo.com
              </div>
              <div className="flex items-center gap-2.5 text-[rgba(255,255,255,0.75)] text-[18px]">
                <Clock className="w-4 h-4 text-[#B9923B] flex-shrink-0" />
                Replies within 1 business day
              </div>
            </div>

            <form onSubmit={handleSubmit} className="px-8 py-10 space-y-6">
              {/* Name + Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-[#1B0D02] font-semibold text-[18px] mb-2">Your name</label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Adam"
                    className={`w-full border rounded-xl px-4 py-3 text-[18px] text-[#1B0D02] placeholder:text-[rgba(27,13,2,0.3)] outline-none transition-colors focus:border-[#B9923B] ${errors.name ? "border-red-400" : "border-[rgba(185,146,59,0.3)]"}`}
                  />
                  {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                </div>
                <div>
                  <label className="block text-[#1B0D02] font-semibold text-[18px] mb-2">Email address</label>
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@email.com"
                    className={`w-full border rounded-xl px-4 py-3 text-[18px] text-[#1B0D02] placeholder:text-[rgba(27,13,2,0.3)] outline-none transition-colors focus:border-[#B9923B] ${errors.email ? "border-red-400" : "border-[rgba(185,146,59,0.3)]"}`}
                  />
                  {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                </div>
              </div>

              {/* Topic */}
              <div>
                <label className="block text-[#1B0D02] font-semibold text-[18px] mb-2">Topic</label>
                <select
                  name="topic"
                  value={form.topic}
                  onChange={handleChange}
                  className={`w-full border rounded-xl px-4 py-3 text-[18px] text-[#1B0D02] outline-none transition-colors focus:border-[#B9923B] bg-white appearance-none ${!form.topic ? "text-[rgba(27,13,2,0.3)]" : ""} ${errors.topic ? "border-red-400" : "border-[rgba(185,146,59,0.3)]"}`}
                >
                  <option value="" disabled>Select a topic...</option>
                  <option value="Orders & Shipping">Orders & Shipping</option>
                  <option value="Subscription">Subscription</option>
                  <option value="Product & Ingredients">Product & Ingredients</option>
                  <option value="Returns & Refunds">Returns & Refunds</option>
                  <option value="Other">Other</option>
                </select>
                {errors.topic && <p className="text-red-500 text-sm mt-1">{errors.topic}</p>}
              </div>

              {/* Message */}
              <div>
                <label className="block text-[#1B0D02] font-semibold text-[18px] mb-2">Message</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Tell us what's going on and we'll get back to you as soon as possible..."
                  className={`w-full border rounded-xl px-4 py-3 text-[18px] text-[#1B0D02] placeholder:text-[rgba(27,13,2,0.3)] outline-none transition-colors focus:border-[#B9923B] resize-none ${errors.message ? "border-red-400" : "border-[rgba(185,146,59,0.3)]"}`}
                />
                {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message}</p>}
              </div>

              <button
                type="submit"
                disabled={state === "submitting"}
                className="fp-cta w-full !text-xl !py-4 disabled:opacity-60"
              >
                {state === "submitting" ? "Opening email..." : "Send Message"}
              </button>
            </form>
          </div>
        )}
      </div>

      <footer className="text-center py-8 text-[rgba(27,13,2,0.35)] text-[18px] font-sans border-t border-[rgba(185,146,59,0.15)]">
        © {new Date().getFullYear()} Frelo · <a href="https://tryfrelo.com" className="hover:text-[#B9923B] transition-colors">tryfrelo.com</a>
      </footer>
    </div>
  );
}
