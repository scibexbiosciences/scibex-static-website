"use client";

import { useState } from "react";
import { inquiryTypes, company } from "@/lib/site-data";

const initial = {
  fullName: "",
  company: "",
  email: "",
  phone: "",
  country: "",
  inquiryType: "",
  message: "",
};

export default function ContactForm() {
  const [form, setForm] = useState(initial);
  const [status, setStatus] = useState("idle");

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const buildMailto = () => {
    const subject = encodeURIComponent(
      `[${form.inquiryType || "General Inquiry"}] — Website Inquiry from ${form.fullName || "Visitor"}`
    );
    const body = encodeURIComponent(
      `Full Name: ${form.fullName}\nCompany: ${form.company}\nEmail: ${form.email}\n` +
        `Phone: ${form.phone}\nCountry: ${form.country}\nInquiry Type: ${form.inquiryType}\n\n` +
        `Message:\n${form.message}\n\n— Sent via scibexbiosciences.com`
    );
    return `mailto:${company.email}?subject=${subject}&body=${body}`;
  };

  const onSubmit = (e) => {
    e.preventDefault();
    window.location.href = buildMailto();
    setStatus("fallback");
  };

  const field =
    "w-full px-3.5 py-2.5 border border-navy/10 rounded-md font-sans text-sm text-ink bg-[#fcfcfd] " +
    "focus:outline-none focus:border-medical focus:ring-[3px] focus:ring-medical/10 transition";

  return (
    <div className="bg-white border border-navy/10 rounded-xl p-7 sm:p-9 shadow-md">
      <form onSubmit={onSubmit}>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="contact-full-name" className="block text-xs font-semibold text-navy mb-1.5 tracking-wide">
              Full Name <span className="text-red-700">*</span>
            </label>
            <input id="contact-full-name" name="fullName" autoComplete="name" value={form.fullName} onChange={update} required
              placeholder="Your name" className={field} />
          </div>
          <div>
            <label htmlFor="contact-company" className="block text-xs font-semibold text-navy mb-1.5 tracking-wide">
              Company Name
            </label>
            <input id="contact-company" name="company" autoComplete="organization" value={form.company} onChange={update}
              placeholder="Your organisation" className={field} />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4 mt-4">
          <div>
            <label htmlFor="contact-email" className="block text-xs font-semibold text-navy mb-1.5 tracking-wide">
              Email (optional)
            </label>
            <input id="contact-email" type="email" name="email" autoComplete="email" value={form.email} onChange={update}
              placeholder="you@company.com" className={field} />
          </div>
          <div>
            <label htmlFor="contact-phone" className="block text-xs font-semibold text-navy mb-1.5 tracking-wide">
              Phone
            </label>
            <input id="contact-phone" type="tel" name="phone" autoComplete="tel" value={form.phone} onChange={update}
              placeholder="+__ _______" className={field} />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4 mt-4">
          <div>
            <label htmlFor="contact-country" className="block text-xs font-semibold text-navy mb-1.5 tracking-wide">
              Country
            </label>
            <input id="contact-country" name="country" autoComplete="country-name" value={form.country} onChange={update}
              placeholder="Country" className={field} />
          </div>
          <div>
            <label htmlFor="contact-inquiry-type" className="block text-xs font-semibold text-navy mb-1.5 tracking-wide">
              Inquiry Type <span className="text-red-700">*</span>
            </label>
            <select id="contact-inquiry-type" name="inquiryType" value={form.inquiryType} onChange={update} required
              className={field}>
              <option value="">Select an option</option>
              {inquiryTypes.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4">
          <label htmlFor="contact-message" className="block text-xs font-semibold text-navy mb-1.5 tracking-wide">
            Message <span className="text-red-700">*</span>
          </label>
          <textarea id="contact-message" name="message" value={form.message} onChange={update} required
            placeholder="Tell us how we can help..."
            className={`${field} min-h-[110px] resize-y`} />
        </div>

        <button type="submit" className="btn btn-navy w-full justify-center mt-5">
          Prepare Inquiry in Email
        </button>

        {status === "fallback" && (
          <p role="status" aria-live="polite" className="mt-3.5 px-4 py-3 rounded-md text-sm bg-gold/10 border border-gold/40 text-[#8a6d20]">
            Your email app should open with the inquiry ready. Review it and press Send in your
            email app; if it does not open, email{" "}
            <a className="font-semibold underline" href={`mailto:${company.email}`}>
              {company.email}
            </a>
            .
          </p>
        )}

        <p className="text-xs text-slate mt-3">
          No email service or API key is required. This form prepares a message in your email app;
          it does not send or store inquiries automatically.
        </p>
      </form>
    </div>
  );
}
