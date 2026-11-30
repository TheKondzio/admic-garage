import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { IconChevronDown, IconPhone, IconWhatsapp } from "@/components/ui/icons";
import { IconCheck } from "@/components/landing/LandingIcons";
import { JsonLd } from "@/components/seo/JsonLd";
import { LandingTracking } from "@/components/landing/LandingTracking";
import { RemoteStartLeadForm } from "@/components/landing/RemoteStartLeadForm";
import { remoteStartBmw as c, remoteStartWhatsappHref } from "@/data/remoteStartBmw";
import { site } from "@/data/site";
import { defaultOgImage, pageMetadata } from "@/lib/seo";

const pageUrl = `${site.url}${c.path}`;

export const metadata: Metadata = pageMetadata({
  title: c.meta.title,
  absoluteTitle: true,
  description: c.meta.description,
  path: c.path,
  images: [{ ...defaultOgImage, alt: c.meta.ogAlt }],
});

// Service powiązany z LocalBusiness (AutoRepair) z layout.tsx przez @id.
// Bez cen i ocen — nie ma ich na stronie.
const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${pageUrl}#usluga`,
  name: "Zdalne odpalanie BMW – aktywacja Remote Engine Start (1CR)",
  alternateName: ["BMW Remote Engine Start", "Aktywacja BMW 1CR", "Zdalne uruchamianie silnika BMW"],
  serviceType: "Kodowanie samochodowe – aktywacja zdalnego uruchamiania silnika",
  description: c.meta.description,
  url: pageUrl,
  provider: { "@type": "AutoRepair", "@id": `${site.url}/#business`, name: site.name, url: site.url, telephone: site.phone },
  areaServed: site.serviceArea.areas.map((name) => ({ "@type": "Place", name })),
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: c.faq.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
};

// Te same stałe stylu co /carplay-i-kodowanie-bmw (jeden system wizualny).
const sectionBase = "py-16 sm:py-24";
const h2Class =
  "font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-paper-100 sm:text-4xl lg:text-5xl";
const leadClass = "mt-5 max-w-2xl text-base leading-relaxed text-paper-300 sm:text-lg";
const h3Class = "font-display text-lg font-bold text-paper-100";
const bodyClass = "text-sm leading-relaxed text-paper-400";
const cardOnDark = "rounded-xl border border-ink-700 bg-ink-900";
const cardOnAlt = "rounded-xl border border-ink-700 bg-ink-950";
const primaryCta =
  "inline-flex min-h-[48px] items-center justify-center rounded bg-accent px-6 py-3 text-sm font-semibold tracking-wide text-white transition-colors hover:bg-accent-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";
const secondaryCta =
  "inline-flex min-h-[48px] items-center justify-center gap-2 rounded border border-ink-600 px-6 py-3 text-sm font-semibold tracking-wide text-paper-100 transition-colors hover:border-paper-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper-300";
const inlineLink = "font-semibold text-accent-light underline-offset-2 hover:text-accent hover:underline";

// Grafika hero jako inline SVG: zero dodatkowych żądań, brak wpływu na LCP/CLS,
// ostra na każdym ekranie. Kluczyk → sygnał → sylwetka auta (bez logotypów marki).
function HeroGraphic() {
  return (
    <svg viewBox="0 0 520 360" role="img" aria-label={c.hero.figureAlt} className="h-auto w-full">
      <defs>
        <linearGradient id="rs-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#262a33" />
          <stop offset="1" stopColor="#111318" />
        </linearGradient>
        <radialGradient id="rs-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#2f6fed" stopOpacity="0.35" />
          <stop offset="1" stopColor="#2f6fed" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="330" cy="250" rx="200" ry="90" fill="url(#rs-glow)" />

      {/* Sylwetka auta */}
      <g transform="translate(150 150)">
        <path
          d="M18 92c-8 0-14-6-14-14v-16c0-8 5-14 13-16l54-12 46-30c8-5 17-8 27-8h86c11 0 21 4 29 11l36 33 42 8c11 2 19 11 19 22v18c0 8-6 14-14 14z"
          fill="url(#rs-body)"
          stroke="#3a3f4b"
          strokeWidth="2"
        />
        <path d="M128 24l-36 24h88V18h-26c-10 0-18 2-26 6zM196 18v30h92l-30-26c-4-3-9-4-14-4z" fill="#0a0b0d" opacity="0.85" />
        <path d="M330 62h20" stroke="#5b8ff9" strokeWidth="4" strokeLinecap="round" />
        <path d="M14 66h14" stroke="#a7abb4" strokeWidth="4" strokeLinecap="round" opacity="0.6" />
        <circle cx="92" cy="94" r="28" fill="#0a0b0d" stroke="#3a3f4b" strokeWidth="6" />
        <circle cx="92" cy="94" r="10" fill="#262a33" />
        <circle cx="300" cy="94" r="28" fill="#0a0b0d" stroke="#3a3f4b" strokeWidth="6" />
        <circle cx="300" cy="94" r="10" fill="#262a33" />
        {/* Spaliny/ciepło — znak pracującego silnika */}
        <path d="M-4 84c-10-6-10-14 0-20M-18 84c-10-6-10-14 0-20" fill="none" stroke="#5b8ff9" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
      </g>

      {/* Sygnał */}
      <g fill="none" stroke="#5b8ff9" strokeWidth="3" strokeLinecap="round">
        <path d="M128 112a40 40 0 0 1 28 28" opacity="0.9" />
        <path d="M134 86a68 68 0 0 1 48 48" opacity="0.6" />
        <path d="M140 60a96 96 0 0 1 68 68" opacity="0.35" />
      </g>

      {/* Kluczyk */}
      <g transform="translate(40 120) rotate(-18)">
        <rect x="0" y="0" width="76" height="118" rx="30" fill="#1a1d24" stroke="#3a3f4b" strokeWidth="2" />
        <circle cx="38" cy="34" r="12" fill="#2f6fed" />
        <path d="M33 34v-4a5 5 0 0 1 10 0v4" fill="none" stroke="#f5f6f7" strokeWidth="2" />
        <rect x="31" y="34" width="14" height="9" rx="2" fill="#f5f6f7" />
        <circle cx="38" cy="66" r="9" fill="#262a33" stroke="#3a3f4b" />
        <circle cx="38" cy="92" r="9" fill="#262a33" stroke="#3a3f4b" />
      </g>

      <text x="330" y="330" textAnchor="middle" fill="#8b909b" fontSize="14" fontFamily="system-ui, sans-serif">
        Remote Engine Start · 1CR
      </text>
    </svg>
  );
}

export default function RemoteStartBmwPage() {
  const { hero, about, how, compat, process, why, contact } = c;

  return (
    <PageShell>
      <Breadcrumbs
        items={[
          { label: "Strona główna", href: "/" },
          { label: "Usługi", href: "/uslugi" },
          { label: "Kodowanie samochodowe", href: "/uslugi/kodowanie-samochodowe" },
          { label: c.breadcrumb },
        ]}
      />

      {/* ================================ 1. HERO ================================ */}
      <section className="relative overflow-hidden border-b border-ink-800 bg-ink-950">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(47,111,237,0.18),transparent_55%),linear-gradient(180deg,#15171d_0%,#0a0b0d_80%)]"
        />
        <Container className="relative grid gap-10 py-12 sm:py-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16 lg:py-24">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-light">{hero.eyebrow}</p>
            <h1 className="mt-4 font-display text-[2.1rem] font-extrabold leading-[1.08] tracking-tight text-paper-100 sm:text-5xl sm:leading-[1.05] lg:text-6xl">
              {hero.h1}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-paper-300 sm:text-lg">{hero.lead}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#formularz" data-track="rs_hero_compat" className={primaryCta}>
                {hero.ctaPrimary}
              </a>
              <a href={site.phoneHref} data-track="rs_hero_phone" className={secondaryCta}>
                <IconPhone className="h-5 w-5" />
                {hero.ctaPhone}: {site.phone}
              </a>
            </div>
            <p className="mt-5 max-w-xl text-sm text-paper-500">{hero.note}</p>
          </div>

          <figure className="enter-rise mx-auto w-full max-w-md lg:max-w-none">
            <div className={`${cardOnDark} bg-ink-900/80 p-4 sm:p-6`}>
              <HeroGraphic />
            </div>
          </figure>
        </Container>
      </section>

      {/* ======================= 2. CZYM JEST REMOTE ENGINE START ======================= */}
      <section id="czym-jest-1cr" className={`scroll-mt-20 bg-ink-950 ${sectionBase}`}>
        <Container className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <h2 className={h2Class}>{about.title}</h2>
            <div className="mt-6 max-w-2xl space-y-4 text-base leading-relaxed text-paper-300 sm:text-lg">
              {about.paragraphs.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </div>
          <div className="space-y-5 lg:pt-2">
            <div className={`${cardOnDark} p-6`}>
              <h3 className={h3Class}>{about.keyTitle}</h3>
              <p className={`mt-2 ${bodyClass} text-paper-300`}>{about.keyText}</p>
            </div>
          </div>
        </Container>

        <Container>
          <h3 className="mt-14 font-display text-2xl font-bold text-paper-100">{about.benefitsTitle}</h3>
          <ul className="mt-6 grid gap-5 md:grid-cols-3">
            {about.benefits.map((b) => (
              <li key={b.title} className={`${cardOnDark} p-6`}>
                <IconCheck className="h-5 w-5 text-accent-light" />
                <h4 className={`mt-3 ${h3Class}`}>{b.title}</h4>
                <p className={`mt-2 ${bodyClass}`}>{b.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* =========================== 3. JAK DZIAŁA (schemat) =========================== */}
      <section id="jak-dziala" className={`scroll-mt-20 border-y border-ink-800 bg-ink-900 ${sectionBase}`}>
        <Container>
          <h2 className={`max-w-3xl ${h2Class}`}>{how.title}</h2>
          <p className={leadClass}>{how.lead}</p>

          <ol className="relative mt-12 grid gap-5 md:grid-cols-4">
            {/* Linia łącząca kroki (tylko desktop) */}
            <span aria-hidden="true" className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-accent/0 via-accent/50 to-accent/0 md:block" />
            {how.steps.map((step, i) => (
              <li key={step.title} className="relative">
                <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-accent/50 bg-ink-950 font-display text-xl font-extrabold text-accent-light">
                  {i + 1}
                </span>
                <div className={`mt-5 ${cardOnAlt} p-6`}>
                  <h3 className={h3Class}>{step.title}</h3>
                  <p className={`mt-2 ${bodyClass}`}>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <p className={`mt-8 max-w-3xl ${bodyClass}`}>{how.note}</p>
        </Container>
      </section>

      {/* ============================ 4. KOMPATYBILNOŚĆ ============================ */}
      <section id="kompatybilnosc" className={`scroll-mt-20 bg-ink-950 ${sectionBase}`}>
        <Container>
          <h2 className={`max-w-3xl ${h2Class}`}>{compat.title}</h2>
          <p className={leadClass}>{compat.lead}</p>

          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {compat.factors.map((f) => (
              <li key={f.title} className={`${cardOnDark} p-6`}>
                <h3 className={h3Class}>{f.title}</h3>
                <p className={`mt-2 ${bodyClass}`}>{f.text}</p>
              </li>
            ))}
          </ul>

          <div className={`mt-8 ${cardOnDark} flex flex-col gap-6 p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between`}>
            <p className="max-w-2xl text-base leading-relaxed text-paper-200">{compat.afterNote}</p>
            <a href="#formularz" data-track="rs_compat_cta" className={`${primaryCta} shrink-0`}>
              {compat.cta}
            </a>
          </div>

          <p className={`mt-6 max-w-3xl ${bodyClass}`}>
            Zobacz też:{" "}
            <Link href="/carplay-i-kodowanie-bmw" className={inlineLink}>
              CarPlay w BMW
            </Link>
            ,{" "}
            <Link href="/uslugi/kodowanie-samochodowe" className={inlineLink}>
              kodowanie samochodowe
            </Link>
            ,{" "}
            <Link href="/uslugi/multimedia-retrofit" className={inlineLink}>
              konwersja aut z USA
            </Link>
            .
          </p>
        </Container>
      </section>

      {/* ============================== 5. PROCES ============================== */}
      <section className={`border-y border-ink-800 bg-ink-900 ${sectionBase}`}>
        <Container>
          <h2 className={`max-w-3xl ${h2Class}`}>{process.title}</h2>
          <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {process.steps.map((step, index) => (
              <li key={step.title} className={`${cardOnAlt} p-6`}>
                <span aria-hidden="true" className="font-display text-4xl font-extrabold text-paper-600">
                  {index + 1}
                </span>
                <h3 className={`mt-3 ${h3Class}`}>{step.title}</h3>
                <p className={`mt-2 ${bodyClass}`}>{step.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* ============================ 6. DLACZEGO ADMIC ============================ */}
      <section className={`bg-ink-950 ${sectionBase}`}>
        <Container>
          <h2 className={h2Class}>{why.title}</h2>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {why.items.map((item) => (
              <li key={item.title} className={`${cardOnDark} p-6`}>
                <h3 className={h3Class}>{item.title}</h3>
                <p className={`mt-2 ${bodyClass}`}>{item.text}</p>
              </li>
            ))}
          </ul>
          <p className={`mt-6 ${bodyClass}`}>
            <Link href="/obszar-dzialania" className={inlineLink}>
              Obszar działania
            </Link>{" "}
            ·{" "}
            <Link href="/realizacje" className={inlineLink}>
              Nasze realizacje
            </Link>
          </p>
        </Container>
      </section>

      {/* ================================== 7. FAQ ================================== */}
      <section id="faq" className={`scroll-mt-20 border-t border-ink-800 bg-ink-950 ${sectionBase}`}>
        <Container className="max-w-3xl">
          <h2 className="font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-paper-100 sm:text-4xl">
            {c.faqTitle}
          </h2>
          {/* Natywne <details>: działa bez JS, odpowiedzi są w HTML. */}
          <div className="mt-8 divide-y divide-ink-700 border-y border-ink-700">
            {c.faq.map((item) => (
              <details key={item.question} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-left [&::-webkit-details-marker]:hidden">
                  <h3 className="font-display text-base font-semibold text-paper-100 sm:text-lg">{item.question}</h3>
                  <IconChevronDown className="h-5 w-5 shrink-0 text-paper-500 transition-transform group-open:rotate-180 group-open:text-accent-light motion-reduce:transition-none" />
                </summary>
                <p className="pb-5 text-sm leading-relaxed text-paper-300 sm:text-base">{item.answer}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      {/* ============================== 8. KONTAKT ============================== */}
      <section id="kontakt" className={`border-t border-ink-800 bg-ink-900 ${sectionBase}`}>
        <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-14">
          <div>
            <h2 className="font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-paper-100 sm:text-4xl">
              {contact.title}
            </h2>
            <ul className="mt-6 space-y-3">
              {contact.points.map((line) => (
                <li key={line} className="flex items-start gap-3 text-sm leading-relaxed text-paper-300 sm:text-base">
                  <IconCheck className="mt-1 h-4 w-4 shrink-0 text-accent-light" />
                  {line}
                </li>
              ))}
            </ul>

            <p className="mt-8 text-sm text-paper-500">Wolisz porozmawiać od razu?</p>
            <div className="mt-3 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <a href={site.phoneHref} data-track="rs_contact_phone" className={primaryCta}>
                <IconPhone className="mr-2 h-5 w-5" />
                {site.phone}
              </a>
              <a
                href={remoteStartWhatsappHref}
                data-track="rs_contact_whatsapp"
                target="_blank"
                rel="noopener noreferrer"
                className={secondaryCta}
              >
                <IconWhatsapp className="h-5 w-5" />
                WhatsApp
              </a>
            </div>
            <p className="mt-4 text-sm text-paper-500">{site.hours}</p>
          </div>

          <div id="formularz" className="scroll-mt-24 lg:scroll-mt-28">
            <RemoteStartLeadForm copy={c.form} source={c.source} whatsappHref={remoteStartWhatsappHref} />
          </div>
        </Container>
      </section>

      <Container className="pb-10 text-xs leading-relaxed text-paper-500">
        <p>BMW jest znakiem towarowym BMW AG. {site.name} nie jest powiązany z BMW AG.</p>
      </Container>

      <LandingTracking />
      <JsonLd data={serviceJsonLd} />
      <JsonLd data={faqJsonLd} />
    </PageShell>
  );
}
