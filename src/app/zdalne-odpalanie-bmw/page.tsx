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
import { localSeoPages } from "@/data/localSeo";
import { defaultOgImage, pageMetadata } from "@/lib/seo";
import { getPublishedProjectBySlug } from "@/lib/supabase/publicProjects";

// Realizacja z panelu pokazana jako dowód. Strona odświeża się co godzinę,
// więc zmiana/usunięcie realizacji w panelu nie zostawi martwego linku na długo.
export const revalidate = 3600;
const REALIZACJA_SLUG = "bmw-g20-aktywacja-remote-start";

const pageUrl = `${site.url}${c.path}`;

export const metadata: Metadata = pageMetadata({
  title: c.meta.title,
  absoluteTitle: true,
  description: c.meta.description,
  path: c.path,
  images: [{ ...defaultOgImage, alt: c.meta.ogAlt }],});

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
  areaServed: localSeoPages.map((p) => ({ "@type": "City", name: p.city })),
};

// VideoObject: pozwala Google pokazać film w wynikach wyszukiwania i w zakładce Wideo.
const videoJsonLd = {
  "@context": "https://schema.org",
  "@type": "VideoObject",
  name: c.video.title,
  description: c.video.description,
  thumbnailUrl: `${site.url}${c.video.poster}`,
  contentUrl: `${site.url}${c.video.src}`,
  uploadDate: c.video.uploadDate,
  duration: c.video.duration,
  width: 720,
  height: 1280,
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

export default async function RemoteStartBmwPage() {
  const { hero, video, about, how, compat, process, why, contact } = c;
  const realizacja = await getPublishedProjectBySlug(REALIZACJA_SLUG);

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

          {/* preload="none": film (4,4 MB) pobiera się dopiero po kliknięciu, więc nie
              obciąża LCP. Wymiary z aspect-ratio = brak przesunięć układu (CLS). */}
          <figure className="mx-auto w-full max-w-[320px]">
            <div className={`${cardOnDark} overflow-hidden p-2`}>
              <video
                src={video.src}
                poster={video.poster}
                width={720}
                height={1280}
                controls
                playsInline
                preload="none"
                aria-label={video.title}
                className="aspect-[9/16] h-auto w-full rounded-lg bg-ink-950 object-cover"
              />
            </div>
            <figcaption className="mt-3 text-center text-sm text-paper-500">{video.caption}</figcaption>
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

          {realizacja && (
            <Link
              href={`/realizacje/${realizacja.slug}`}
              className={`mt-8 block max-w-3xl ${cardOnAlt} p-6 transition-colors hover:border-accent/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent`}
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-accent-light">Nasza realizacja</p>
              <p className={`mt-2 ${h3Class}`}>{realizacja.title}</p>
              {realizacja.description && <p className={`mt-2 ${bodyClass}`}>{realizacja.description}</p>}
              <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-accent-light">
                Zobacz realizację <span aria-hidden="true">→</span>
              </span>
            </Link>
          )}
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
      <JsonLd data={videoJsonLd} />
      <JsonLd data={faqJsonLd} />
    </PageShell>
  );
}
