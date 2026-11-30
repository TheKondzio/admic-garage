"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { IconPhone } from "@/components/ui/icons";
import { IconCheck } from "@/components/landing/LandingIcons";
import { Field, inputClasses, isPhone } from "@/components/landing/LeadFormFields";
import { site } from "@/data/site";
import { trackConversion, trackEvent } from "@/lib/tracking";

// Formularz podstrony /zdalne-odpalanie-bmw: imię, telefon, model, rocznik,
// silnik, wiadomość i zgoda. Ten sam endpoint (/api/contact → Formspree), te same
// pola i style co formularz BMW CarPlay — sukces tylko po odpowiedzi 2xx.

type Values = { name: string; phone: string; model: string; year: string; engine: string; message: string };
type Errors = Partial<Record<keyof Values | "consent", string>>;
type Status = "idle" | "sending" | "success" | "error";

const initialValues: Values = { name: "", phone: "", model: "", year: "", engine: "", message: "" };
const FIELD_ORDER: Array<keyof Values | "consent"> = ["name", "phone", "model", "year", "consent"];

// Teksty przychodzą z serwera (data/remoteStartBmw.ts) jako propsy, żeby cała
// treść strony (FAQ itd.) nie trafiała do paczki JS formularza.
type Props = {
  copy: { title: string; lead: string; submit: string; afterNote: string };
  source: string;
  whatsappHref: string;
};

function validate(v: Values, consent: boolean, now = new Date()): Errors {
  const e: Errors = {};
  const year = Number(v.year.trim());
  if (v.name.trim().length < 2) e.name = "Podaj imię (min. 2 znaki).";
  if (!isPhone(v.phone)) e.phone = "Podaj numer telefonu (min. 9 cyfr).";
  if (v.model.trim().length < 2) e.model = "Podaj model BMW, np. X5 G05.";
  if (!/^\d{4}$/.test(v.year.trim()) || year < 1990 || year > now.getFullYear() + 1)
    e.year = "Podaj rocznik jako 4 cyfry, np. 2020.";
  if (!consent) e.consent = "Zaznacz zgodę, żeby wysłać zapytanie.";
  return e;
}

export function RemoteStartLeadForm({ copy, source, whatsappHref }: Props) {
  const [values, setValues] = useState<Values>(initialValues);
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const startedRef = useRef(false);
  const successRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);

  function setField<K extends keyof Values>(key: K, value: Values[K]) {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  }

  function handleFocusCapture() {
    if (startedRef.current) return;
    startedRef.current = true;
    trackEvent("form_start", { form: source });
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;

    const found = validate(values, consent);
    setErrors(found);
    const firstInvalid = FIELD_ORDER.find((key) => found[key]);
    if (firstInvalid) {
      document.getElementById(`rs-${firstInvalid}`)?.focus();
      return;
    }

    // Pułapka na boty: wypełnione ukryte pole = nic nie wysyłamy, bez konwersji.
    if (String(new FormData(e.currentTarget).get("_gotcha") ?? "")) {
      setStatus("success");
      return;
    }

    setStatus("sending");
    const model = values.model.trim();
    const year = values.year.trim();
    const engine = values.engine.trim();

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name.trim(),
          phone: values.phone.trim(),
          car: `BMW ${model}, ${year}${engine ? `, ${engine}` : ""}`,
          model,
          year,
          engine: engine || undefined,
          service: "Zdalne odpalanie BMW (Remote Engine Start 1CR)",
          message: values.message.trim() || undefined,
          source,
          page: window.location.pathname,
          consent: "tak",
        }),
      });
      if (!res.ok) throw new Error("Request failed");

      // Do analityki bez danych osobowych.
      trackEvent("generate_lead", { form: source, contact_type: "phone" });
      trackConversion("lead_bmw");

      setStatus("success");
      setValues(initialValues);
      setConsent(false);
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="rounded-xl border border-emerald-500/40 bg-ink-900 p-6 outline-none sm:p-8"
      >
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
          <IconCheck className="h-5 w-5" />
        </span>
        <p className="mt-4 font-display text-xl font-semibold text-paper-100">Dziękujemy, zapytanie zostało wysłane.</p>
        <p className="mt-3 text-sm leading-relaxed text-paper-300">
          Sprawdzimy, czy w Twoim BMW da się aktywować zdalne odpalanie, i oddzwonimy na podany numer.
        </p>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <a
            href={site.phoneHref}
            data-track="rs_success_phone"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded border border-ink-600 px-5 py-3 text-sm font-semibold text-paper-100 hover:border-paper-300"
          >
            <IconPhone className="h-5 w-5" />
            {site.phone}
          </a>
          <a
            href={whatsappHref}
            data-track="rs_success_whatsapp"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center justify-center rounded border border-ink-600 px-5 py-3 text-sm font-semibold text-paper-100 hover:border-paper-300"
          >
            WhatsApp
          </a>
        </div>
      </div>
    );
  }

  const describedBy = (key: keyof Values) => (errors[key] ? `rs-${key}-error` : undefined);

  return (
    <form
      onSubmit={handleSubmit}
      onFocusCapture={handleFocusCapture}
      noValidate
      aria-labelledby="rs-form-title"
      className="rounded-xl border border-ink-700 bg-ink-950 p-5 shadow-card sm:p-8"
    >
      <h3 id="rs-form-title" className="font-display text-xl font-bold leading-snug text-paper-100 sm:text-2xl">
        {copy.title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-paper-400">{copy.lead}</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <Field id="rs-name" label="Imię" error={errors.name}>
          <input
            id="rs-name"
            name="name"
            value={values.name}
            onChange={(e) => setField("name", e.target.value)}
            className={inputClasses}
            autoComplete="given-name"
            placeholder="Jan"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={describedBy("name")}
            required
          />
        </Field>
        <Field id="rs-phone" label="Telefon" error={errors.phone}>
          <input
            id="rs-phone"
            name="phone"
            type="tel"
            value={values.phone}
            onChange={(e) => setField("phone", e.target.value)}
            className={inputClasses}
            autoComplete="tel"
            inputMode="tel"
            placeholder="np. 600 000 000"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={describedBy("phone")}
            required
          />
        </Field>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <Field id="rs-model" label="Model BMW" error={errors.model}>
          <input
            id="rs-model"
            name="model"
            value={values.model}
            onChange={(e) => setField("model", e.target.value)}
            className={inputClasses}
            autoComplete="off"
            placeholder="np. X5 G05"
            aria-invalid={Boolean(errors.model)}
            aria-describedby={describedBy("model")}
            required
          />
        </Field>
        <Field id="rs-year" label="Rocznik" error={errors.year}>
          <input
            id="rs-year"
            name="year"
            inputMode="numeric"
            maxLength={4}
            value={values.year}
            onChange={(e) => setField("year", e.target.value.replace(/\D/g, ""))}
            className={inputClasses}
            autoComplete="off"
            placeholder="np. 2020"
            aria-invalid={Boolean(errors.year)}
            aria-describedby={describedBy("year")}
            required
          />
        </Field>
      </div>

      <div className="mt-4">
        <Field id="rs-engine" label="Silnik" optional hint="Np. 30d, 40i, M50i albo pojemność i paliwo.">
          <input
            id="rs-engine"
            name="engine"
            value={values.engine}
            onChange={(e) => setField("engine", e.target.value)}
            className={inputClasses}
            autoComplete="off"
            aria-describedby="rs-engine-hint"
          />
        </Field>
      </div>

      <div className="mt-4">
        <Field id="rs-message" label="Dodatkowa wiadomość" optional hint="Możesz tu wpisać VIN – przyspiesza sprawdzenie.">
          <textarea
            id="rs-message"
            name="message"
            value={values.message}
            onChange={(e) => setField("message", e.target.value)}
            className={inputClasses}
            rows={3}
            aria-describedby="rs-message-hint"
          />
        </Field>
      </div>

      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      <p className="mt-5 text-xs leading-relaxed text-paper-500">
        Administratorem Twoich danych osobowych jest ADMIC GARAGE. Dane z formularza (w tym dane auta) przetwarzamy
        wyłącznie w celu udzielenia odpowiedzi na Twoje zapytanie. Szczegóły w{" "}
        <Link href="/polityka-prywatnosci" className="text-accent-light underline underline-offset-2 hover:text-accent">
          polityce prywatności
        </Link>
        .
      </p>

      <label className="mt-4 flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-paper-400">
        <input
          id="rs-consent"
          type="checkbox"
          checked={consent}
          onChange={(e) => {
            setConsent(e.target.checked);
            if (errors.consent) setErrors((prev) => ({ ...prev, consent: undefined }));
          }}
          className="mt-0.5 h-5 w-5 shrink-0 rounded border-ink-600 bg-ink-950 accent-accent"
          aria-invalid={Boolean(errors.consent)}
          aria-describedby={errors.consent ? "rs-consent-error" : undefined}
        />
        <span>
          Wyrażam zgodę na przetwarzanie moich danych osobowych podanych w formularzu przez ADMIC GARAGE w celu
          udzielenia odpowiedzi na moje zapytanie. *
        </span>
      </label>
      {errors.consent && (
        <p id="rs-consent-error" className="mt-1.5 text-xs font-medium text-red-400">
          {errors.consent}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-6 inline-flex min-h-[52px] w-full items-center justify-center rounded bg-accent px-5 py-3 text-base font-semibold text-white transition-colors hover:bg-accent-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-60"
      >
        {status === "sending" ? "Wysyłanie…" : copy.submit}
      </button>

      <p className="mt-4 text-xs leading-relaxed text-paper-500">{copy.afterNote}</p>

      {status === "error" && (
        <p role="alert" className="mt-4 text-sm font-semibold text-amber-400">
          Nie udało się wysłać zapytania. Spróbuj ponownie za chwilę albo zadzwoń: {site.phone}.
        </p>
      )}
    </form>
  );
}
