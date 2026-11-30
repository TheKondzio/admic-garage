import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/layout/PageShell";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { CtaBand } from "@/components/services/CtaBand";
import { BeforeAfter } from "@/components/projects/BeforeAfter";
import { RelatedServices } from "@/components/services/RelatedServices";
import { IconCamera } from "@/components/ui/icons";
import { getCoverAlt, getBeforeAlt, getAfterAlt } from "@/data/projects";
import { getServiceBySlug } from "@/data/services";
import { getPublishedProjectBySlug } from "@/lib/supabase/publicProjects";
import { pageMetadata } from "@/lib/seo";

// Dynamiczna strona — dane z Supabase w czasie żądania. Nowe/edytowane
// realizacje w panelu pojawiają się tu bez redeployu.
export const dynamic = "force-dynamic";

// Opisy wpisywane w panelu bywają bardzo krótkie (40–80 znaków), a kilka
// realizacji miało identyczny. Krótki opis uzupełniamy tytułem realizacji
// (unikalnym) i informacją o firmie, żeby każdy wynik w Google miał pełny opis.
function projectMetaDescription(title: string, description?: string): string {
  const base = description?.trim() || "";
  if (base.length >= 110) return base;
  const lead = base ? `${base.replace(/\.?$/, ".")} ` : "";
  const full = `${lead}Realizacja: ${title}. ADMIC GARAGE — kodowanie z dojazdem, Kraków i okolice.`;
  if (full.length <= 160) return full;
  // Cięcie na granicy słowa, żeby Google nie pokazywał uciętego wyrazu.
  return `${full.slice(0, full.lastIndexOf(" ", 157))}…`;
}

// Realizacja BMW linkuje do podstrony usługi, której dotyczy — przekazuje jej
// „moc” i prowadzi czytelnika do formularza. Dopasowanie po tytule/pojeździe.
function matchingLanding(text: string) {
  if (/remote\s*start|zdaln\w* (odpal|uruchom)|\b1cr\b/i.test(text))
    return {
      href: "/zdalne-odpalanie-bmw",
      title: "Zdalne odpalanie BMW (Remote Engine Start 1CR)",
      text: "Sprawdź, czy w Twoim BMW da się aktywować uruchamianie silnika z fabrycznego kluczyka.",
    };
  if (/\bbmw\b/i.test(text) && /carplay/i.test(text))
    return {
      href: "/carplay-i-kodowanie-bmw",
      title: "Aktywacja Apple CarPlay w BMW",
      text: "Sprawdź, jaki masz iDrive i czy CarPlay da się aktywować w Twoim BMW.",
    };
  return undefined;
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const project = await getPublishedProjectBySlug(params.slug);
  if (!project) return {};
  return pageMetadata({
    title: project.title,
    description: projectMetaDescription(project.title, project.description),
    path: `/realizacje/${project.slug}`,
    // Okładka realizacji jako obraz udostępniania (jeśli jest) — inaczej domyślny og-image.
    images: project.coverImage ? [{ url: project.coverImage, alt: getCoverAlt(project) }] : undefined,
  });
}

export default async function ProjectPage({ params }: { params: { slug: string } }) {
  const project = await getPublishedProjectBySlug(params.slug);
  if (!project) notFound();

  const relatedService = project.service ? getServiceBySlug(project.service) : undefined;
  const landing = matchingLanding(`${project.title} ${project.vehicle ?? ""}`);

  return (
    <PageShell>
      <Breadcrumbs
        items={[
          { label: "Strona główna", href: "/" },
          { label: "Realizacje", href: "/realizacje" },
          { label: project.title },
        ]}
      />

      <section className="bg-ink-950 py-16 sm:py-20">
        <Container className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-accent-light">
            {project.category}
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold text-paper-100 sm:text-4xl">
            {project.title}
          </h1>
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-sm text-paper-300">
            {project.vehicle && <span>{project.vehicle}</span>}
            {project.date && <span>{project.date}</span>}
          </div>
          {project.description && (
            <p className="mt-6 text-base leading-relaxed text-paper-300">{project.description}</p>
          )}
        </Container>
      </section>

      <section className="border-t border-ink-800 bg-ink-900/40 py-16">
        <Container>
          <div className="relative flex aspect-[16/9] items-center justify-center overflow-hidden rounded border border-ink-800 bg-ink-900 text-paper-500">
            {project.coverImage ? (
              <Image
                src={project.coverImage}
                alt={getCoverAlt(project)}
                fill
                sizes="(min-width: 1024px) 1100px, 100vw"
                className="object-cover"
              />
            ) : (
              <IconCamera className="h-10 w-10" />
            )}
          </div>

          {project.images && project.images.length > 0 && (
            <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
              {project.images.map((image, i) => (
                <div key={image.src} className="relative aspect-[4/3] overflow-hidden rounded border border-ink-800 bg-ink-900">
                  <Image src={image.src} alt={image.alt || `${project.title} — zdjęcie ${i + 1}`} fill sizes="(min-width: 640px) 33vw, 50vw" className="object-cover" />
                </div>
              ))}
            </div>
          )}
        </Container>
      </section>

      {(project.beforeImage || project.afterImage) && (
        <section className="border-t border-ink-800 bg-ink-950 py-16">
          <Container>
            <h2 className="mb-6 font-display text-xl font-semibold text-paper-100">Przed / Po</h2>
            <BeforeAfter
              beforeImage={project.beforeImage}
              beforeAlt={getBeforeAlt(project)}
              afterImage={project.afterImage}
              afterAlt={getAfterAlt(project)}
            />
          </Container>
        </section>
      )}

      {landing && (
        <section className="bg-ink-950 pb-14">
          <Container className="max-w-3xl">
            <Link
              href={landing.href}
              className="block rounded border border-ink-800 bg-ink-900 p-6 transition-colors hover:border-accent/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <p className="font-display text-lg font-semibold text-paper-100">{landing.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-paper-400">{landing.text}</p>
              <span className="mt-3 inline-block text-sm font-semibold text-accent-light">
                Sprawdź swoje BMW <span aria-hidden="true">→</span>
              </span>
            </Link>
          </Container>
        </section>
      )}

      <section className="border-t border-ink-800 bg-ink-900/40 py-14">
        <Container>
          <CtaBand title="Chcesz podobny efekt w swoim aucie?" />
        </Container>
      </section>

      {relatedService && (
        <section className="border-t border-ink-800 bg-ink-950 py-16 sm:py-20">
          <Container>
            <RelatedServices services={[relatedService]} />
          </Container>
        </section>
      )}
    </PageShell>
  );
}
