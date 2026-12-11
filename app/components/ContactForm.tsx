"use client";

import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Check, CheckCircle2, Copy, Mail, Sparkles } from "lucide-react";
import { SERVICE_PACKAGES } from "../data/siteData";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name."),
  email: z.string().trim().min(1, "Email is required.").email("Enter a valid email address."),
  message: z.string().trim().min(10, "Tell us a little more — at least 10 characters."),
  service: z.string().min(1, "Please select a service.")
});

type ContactValues = z.infer<typeof contactSchema>;

type ContactFormProps = {
  services: string[];
  prefillService?: string;
  prefillSubPackage?: string;
  prefillMessage?: string;
  prefillKey?: number;
};

const TIMELINE_OPTIONS = ["ASAP (1–2 Weeks)", "Standard (2–4 Weeks)", "Flexible / Roadmap"] as const;

export function ContactForm({
  services,
  prefillService,
  prefillSubPackage,
  prefillMessage,
  prefillKey = 0
}: ContactFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [selectedTrack, setSelectedTrack] = useState<string>("");
  const [timeline, setTimeline] = useState<string>(TIMELINE_OPTIONS[1]);
  const [lastDraft, setLastDraft] = useState<string>("");
  const [copied, setCopied] = useState(false);
  const [syncedNotice, setSyncedNotice] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors, isSubmitting }
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", message: "", service: "" }
  });

  const currentService = watch("service");

  const availableTracks = useMemo(() => {
    const matched = SERVICE_PACKAGES.find((pkg) => pkg.title === currentService);
    return matched ? matched.subPackages.map((s) => s.name) : [];
  }, [currentService]);

  useEffect(() => {
    if (!prefillKey) return;
    setSubmitted(false);
    if (prefillService && services.includes(prefillService)) {
      setValue("service", prefillService, { shouldValidate: true });
    }
    if (prefillSubPackage) {
      setSelectedTrack(prefillSubPackage);
    } else {
      setSelectedTrack("");
    }
    if (prefillMessage) {
      setValue("message", prefillMessage, { shouldValidate: true });
    }
    setSyncedNotice(true);
  }, [prefillKey, prefillService, prefillSubPackage, prefillMessage, services, setValue]);

  useEffect(() => {
    if (selectedTrack && !availableTracks.includes(selectedTrack)) {
      setSelectedTrack("");
    }
  }, [availableTracks, selectedTrack]);

  const onSubmit = async (values: ContactValues) => {
    const serviceLabel = selectedTrack ? `${values.service} — ${selectedTrack}` : values.service;
    const subject = `New project enquiry — ${serviceLabel}`;
    const body = [
      `Name: ${values.name}`,
      `Email: ${values.email}`,
      `Package: ${serviceLabel}`,
      `Target Timeline: ${timeline}`,
      "",
      values.message
    ].join("\n");

    setLastDraft(`To: hello@therocketdesign.com\nSubject: ${subject}\n\n${body}`);
    window.location.href = `mailto:hello@therocketdesign.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSubmitted(true);
    setSyncedNotice(false);
    reset();
    setSelectedTrack("");
  };

  const handleCopyDraft = async () => {
    if (!lastDraft || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(lastDraft);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API unavailable in restricted environments
    }
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-start justify-center rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-rocket-lime/20 text-rocket-lime">
          <CheckCircle2 size={26} />
        </div>
        <h3 className="mt-5 text-2xl font-black tracking-[-0.03em]">Thanks — your draft is ready.</h3>
        <p className="mt-3 max-w-sm text-sm leading-7 text-white/55">
          We opened your email app with the details filled in. Hit send and we&apos;ll get back to
          you within 24 hours.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="inline-flex h-11 items-center justify-center rounded-full border border-white/15 px-5 text-sm font-bold text-white/80 transition hover:border-white/30 hover:text-white"
          >
            Send another message
          </button>
          <button
            type="button"
            onClick={handleCopyDraft}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-rocket-lime px-5 text-sm font-bold text-rocket-ink transition hover:bg-white"
          >
            {copied ? <Check size={15} /> : <Copy size={15} />}
            {copied ? "Copied Brief" : "Copy Brief Text"}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur sm:p-8"
    >
      {syncedNotice && (
        <div className="mb-5 flex items-center justify-between gap-2 rounded-xl border border-rocket-lime/35 bg-rocket-lime/15 px-4 py-2.5 text-xs font-bold text-rocket-lime">
          <span className="inline-flex items-center gap-2">
            <Sparkles size={14} />
            Package &amp; scope details pre-filled for you.
          </span>
          <button
            type="button"
            onClick={() => setSyncedNotice(false)}
            className="text-[11px] underline opacity-80 hover:opacity-100"
          >
            Dismiss
          </button>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="input-label text-white/50">
            Name
          </label>
          <input
            id="contact-name"
            type="text"
            placeholder="Your name"
            className={errors.name ? "text-input-error" : "text-input"}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            {...register("name")}
          />
          {errors.name && (
            <p id="contact-name-error" className="mt-1.5 text-xs font-semibold text-[#ff8f7a]">
              {errors.name.message}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="contact-email" className="input-label text-white/50">
            Email
          </label>
          <input
            id="contact-email"
            type="email"
            placeholder="your@email.com"
            className={errors.email ? "text-input-error" : "text-input"}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            {...register("email")}
          />
          {errors.email && (
            <p id="contact-email-error" className="mt-1.5 text-xs font-semibold text-[#ff8f7a]">
              {errors.email.message}
            </p>
          )}
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="contact-service" className="input-label text-white/50">
          Service Package
        </label>
        <select
          id="contact-service"
          className={errors.service ? "text-input-error" : "text-input"}
          aria-invalid={Boolean(errors.service)}
          aria-describedby={errors.service ? "contact-service-error" : undefined}
          {...register("service")}
        >
          <option value="">Select a service…</option>
          {services.map((service) => (
            <option key={service} value={service}>
              {service}
            </option>
          ))}
        </select>
        {errors.service && (
          <p id="contact-service-error" className="mt-1.5 text-xs font-semibold text-[#ff8f7a]">
            {errors.service.message}
          </p>
        )}
      </div>

      {/* Dynamic Sub-Package Selector when selected service has tracks */}
      {availableTracks.length > 0 && (
        <div className="mt-4">
          <div className="input-label text-white/50">Specific Track / Sub-Package (Optional)</div>
          <div className="flex flex-wrap gap-2">
            {availableTracks.map((track) => {
              const active = selectedTrack === track;
              return (
                <button
                  key={track}
                  type="button"
                  onClick={() => setSelectedTrack(active ? "" : track)}
                  aria-pressed={active}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                    active
                      ? "bg-rocket-lime text-rocket-ink"
                      : "border border-white/15 bg-white/5 text-white/75 hover:border-white/35 hover:text-white"
                  }`}
                >
                  {track}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Timeline preference */}
      <div className="mt-4">
        <div className="input-label text-white/50">Preferred Timeline</div>
        <div className="flex flex-wrap gap-2">
          {TIMELINE_OPTIONS.map((opt) => {
            const active = timeline === opt;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => setTimeline(opt)}
                aria-pressed={active}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                  active
                    ? "bg-white text-rocket-ink"
                    : "border border-white/15 bg-white/5 text-white/65 hover:border-white/30 hover:text-white"
                }`}
              >
                {opt}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="contact-message" className="input-label text-white/50">
          What are you working on?
        </label>
        <textarea
          id="contact-message"
          rows={5}
          placeholder="Tell us about your project, data, deliverables, and goals."
          className={`${errors.message ? "text-input-error" : "text-input"} resize-none`}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          {...register("message")}
        />
        {errors.message && (
          <p id="contact-message-error" className="mt-1.5 text-xs font-semibold text-[#ff8f7a]">
            {errors.message.message}
          </p>
        )}
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <button type="submit" className="dark-button" disabled={isSubmitting}>
          {isSubmitting ? "Sending…" : "Send Message"}
          <Mail size={17} />
        </button>
        <a
          href="#estimator"
          className="inline-flex h-12 items-center justify-center rounded-full border border-white/15 px-6 text-sm font-bold text-white/70 transition hover:border-white/30 hover:text-white"
        >
          Configure Scope
        </a>
      </div>
    </form>
  );
}
