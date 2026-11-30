import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceGrid } from "@/components/services/ServiceGrid";
import { Reveal } from "@/components/ui/Reveal";
import { confirmedServices } from "@/data/services";

export function Services() {
  return (
    <section id="uslugi" className="bg-ink-950 py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Co robimy"
            title="Nasze usługi"
            description="Trzy jasne kategorie: mycie detailingowe, kodowanie samochodowe i multimedia z retrofitem. Kliknij usługę, żeby zobaczyć pełne informacje, proces i FAQ."
          />

          <div className="mt-12">
            <ServiceGrid services={confirmedServices} size="lg" />
          </div>

          <p className="mt-8 text-sm text-paper-400">
            Masz BMW? Zobacz też{" "}
            <Link href="/zdalne-odpalanie-bmw" className="font-semibold text-accent-light hover:text-accent">
              zdalne odpalanie BMW (Remote Engine Start 1CR) <span aria-hidden="true">→</span>
            </Link>
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
