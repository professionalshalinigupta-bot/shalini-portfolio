"use client";

import { FormEvent, useState } from "react";
import { ArrowRight, CheckCircle2, Mail, Phone, Store, User } from "lucide-react";
import { site } from "@/lib/constants";

type LeadFormState = {
  name: string;
  business: string;
  phone: string;
  email: string;
};

const initialForm: LeadFormState = {
  name: "",
  business: "",
  phone: "",
  email: ""
};

export function LeadForm() {
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function updateField(field: keyof LeadFormState, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!form.name.trim() || !form.business.trim() || !form.phone.trim() || !form.email.trim()) {
      return;
    }

    setSubmitting(true);

    sendLeadEmail();

    setSubmitted(true);
    window.setTimeout(() => {
      window.location.assign(createWhatsAppUrl());
    }, 2400);
  }

  function createLeadMessage() {
    return [
      "Hi Shalini, I filled the strategy call form.",
      "",
      `Name: ${form.name.trim()}`,
      `Business: ${form.business.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Email: ${form.email.trim()}`,
      "",
      "I want to discuss my business growth."
    ].join("\n");
  }

  function createWhatsAppUrl() {
    return `https://api.whatsapp.com/send?phone=${site.whatsappPhone}&text=${encodeURIComponent(createLeadMessage())}`;
  }

  function sendLeadEmail() {
    const iframeName = "formsubmit-hidden-frame";
    let iframe = document.querySelector<HTMLIFrameElement>(`iframe[name="${iframeName}"]`);

    if (!iframe) {
      iframe = document.createElement("iframe");
      iframe.name = iframeName;
      iframe.style.display = "none";
      document.body.appendChild(iframe);
    }

    const hiddenForm = document.createElement("form");
    hiddenForm.method = "POST";
    hiddenForm.action = "https://formsubmit.co/professionalshalinigupta@gmail.com";
    hiddenForm.target = iframeName;
    hiddenForm.style.display = "none";

    const fields = {
      name: form.name.trim(),
      business: form.business.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      message: createLeadMessage(),
      _replyto: form.email.trim(),
      _subject: "New portfolio strategy call lead",
      _template: "table",
      _captcha: "false",
      _honey: ""
    };

    Object.entries(fields).forEach(([name, value]) => {
      const input = document.createElement("input");
      input.type = "hidden";
      input.name = name;
      input.value = value;
      hiddenForm.appendChild(input);
    });

    document.body.appendChild(hiddenForm);
    hiddenForm.submit();
    window.setTimeout(() => hiddenForm.remove(), 10000);
  }

  if (submitted) {
    return (
      <div
        id="lead-form"
        className="scroll-mt-28 rounded-[8px] border border-white/15 bg-white p-6 text-left shadow-[0_24px_70px_rgba(15,23,42,0.22)] sm:p-8"
      >
        <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-teal-50 text-teal-700">
          <CheckCircle2 aria-hidden="true" className="h-7 w-7" />
        </div>
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-blue-700">Thank you</p>
        <h3 className="mt-2 font-[var(--font-manrope)] text-2xl font-bold leading-tight text-slate-950">
          Your details have been received.
        </h3>
        <p className="mt-3 text-sm leading-7 text-slate-600">
          Thank you for trusting Shalini Gupta with your growth inquiry. You&apos;re being redirected
          to WhatsApp now so we can continue the conversation personally.
        </p>
        <div className="mt-6 rounded-[8px] border border-blue-100 bg-blue-50 p-4 text-sm font-semibold leading-6 text-blue-900">
          Please keep WhatsApp ready. Your strategy call request has also been sent by email.
        </div>
      </div>
    );
  }

  return (
    <form
      id="lead-form"
      onSubmit={handleSubmit}
      className="scroll-mt-28 rounded-[8px] border border-white/15 bg-white p-5 text-left shadow-[0_24px_70px_rgba(15,23,42,0.22)] sm:p-6"
    >
      <div className="mb-6">
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-blue-700">Free Strategy Call</p>
        <h3 className="mt-2 font-[var(--font-manrope)] text-2xl font-bold text-slate-950">
          Tell me where your business is stuck.
        </h3>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Fill this out and you&apos;ll be redirected to WhatsApp for the next step.
        </p>
      </div>

      <div className="grid gap-4">
        <label className="block">
          <span className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-800">
            <User aria-hidden="true" className="h-4 w-4 text-blue-700" />
            Name
          </span>
          <input
            required
            type="text"
            value={form.name}
            onChange={(event) => updateField("name", event.target.value)}
            placeholder="Your full name"
            className="focus-ring min-h-12 w-full rounded-[8px] border border-slate-200 bg-slate-50 px-4 text-sm text-slate-950 outline-none transition-colors placeholder:text-slate-400 focus:border-blue-300 focus:bg-white"
          />
        </label>

        <label className="block">
          <span className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-800">
            <Store aria-hidden="true" className="h-4 w-4 text-blue-700" />
            Business
          </span>
          <input
            required
            type="text"
            value={form.business}
            onChange={(event) => updateField("business", event.target.value)}
            placeholder="Business or brand name"
            className="focus-ring min-h-12 w-full rounded-[8px] border border-slate-200 bg-slate-50 px-4 text-sm text-slate-950 outline-none transition-colors placeholder:text-slate-400 focus:border-blue-300 focus:bg-white"
          />
        </label>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-800">
              <Phone aria-hidden="true" className="h-4 w-4 text-blue-700" />
              Phone No.
            </span>
            <input
              required
              type="tel"
              value={form.phone}
              onChange={(event) => updateField("phone", event.target.value)}
              placeholder="+977 98XXXXXXXX"
              className="focus-ring min-h-12 w-full rounded-[8px] border border-slate-200 bg-slate-50 px-4 text-sm text-slate-950 outline-none transition-colors placeholder:text-slate-400 focus:border-blue-300 focus:bg-white"
            />
          </label>

          <label className="block">
            <span className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-800">
              <Mail aria-hidden="true" className="h-4 w-4 text-blue-700" />
              Email
            </span>
            <input
              required
              type="email"
              value={form.email}
              onChange={(event) => updateField("email", event.target.value)}
              placeholder="you@example.com"
              className="focus-ring min-h-12 w-full rounded-[8px] border border-slate-200 bg-slate-50 px-4 text-sm text-slate-950 outline-none transition-colors placeholder:text-slate-400 focus:border-blue-300 focus:bg-white"
            />
          </label>
        </div>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="focus-ring mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-blue-700 px-5 text-sm font-bold text-white shadow-[0_18px_38px_rgba(37,99,235,0.24)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-600 disabled:cursor-wait disabled:opacity-80"
      >
        {submitting ? "Sending your details..." : "Submit & Continue on WhatsApp"}
        <ArrowRight aria-hidden="true" className="h-4 w-4" />
      </button>
    </form>
  );
}
