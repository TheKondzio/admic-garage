import type { FaqItem } from "@/types";
import { site } from "@/data/site";

// Treść podstrony /zdalne-odpalanie-bmw (Remote Engine Start, kod opcji 1CR).
//
// ZASADA (jak w bmwLanding.ts): bez cen, czasów realizacji, gwarancji, opinii,
// listy „kompatybilnych modeli” i certyfikatów. Każda informacja techniczna
// poniżej jest albo ogólna („zależy od auta”), albo potwierdzona źródłem.
//
// WERYFIKACJA (listopad 2026):
//  - 1CR = fabryczna opcja BMW „Remote Engine Start” (zdalne uruchamianie silnika);
//  - BMW UK (sklep ConnectedDrive, oferta Remote Engine Start): uruchomienie
//    kluczykiem, Digital Key, timerem w aucie lub aplikacją My BMW — zależnie od
//    auta i rynku; funkcja służy przygotowaniu temperatury wnętrza;
//  - instrukcje obsługi (m.in. X1, M3, X4): silnik wyłącza się automatycznie
//    po ok. 15 minutach; wymagane jest włączenie automatycznego startu silnika;
//  - sprzedawcy aktywacji (bimmer-tech, MODE): aktywacja przez kodowanie dotyczy
//    nowszych aut (BDC3 / iDrive 7+) z automatyczną skrzynią; część wersji
//    silnikowych (np. niektóre diesle) nie jest obsługiwana; aktualizacja
//    oprogramowania w serwisie może usunąć kodowanie.
// Dokładna sekwencja przycisków na kluczyku NIE jest opisana — różni się między
// modelami, a potwierdzają ją tylko relacje użytkowników.

export const remoteStartBmw = {
  path: "/zdalne-odpalanie-bmw",
  // Trafia do tematu e-maila z formularza (Formspree).
  source: "lp-bmw-zdalne-odpalanie-1cr",

  meta: {
    title: "Zdalne odpalanie BMW – aktywacja 1CR | ADMIC GARAGE",
    description:
      "Aktywacja zdalnego uruchamiania silnika BMW (Remote Engine Start, kod 1CR) z fabrycznego kluczyka. Sprawdzamy kompatybilność Twojego BMW. Kraków i okolice.",
    ogAlt: "Zdalne odpalanie BMW z kluczyka – aktywacja Remote Engine Start 1CR, ADMIC GARAGE",
  },

  breadcrumb: "Zdalne odpalanie BMW",

  hero: {
    eyebrow: "BMW Remote Engine Start · kod opcji 1CR",
    h1: "Zdalne odpalanie BMW – aktywacja Remote Engine Start 1CR",
    lead: "Uruchom silnik BMW z fabrycznego kluczyka, zanim wsiądziesz. Sprawdzamy, czy Twoje auto to obsługuje, i aktywujemy funkcję przez kodowanie.",
    ctaPrimary: "Sprawdź kompatybilność",
    ctaPhone: "Zadzwoń",
    note: "Najpierw sprawdzamy auto, potem ustalamy cenę.",
  },

  // Film: public/videos/zdalne-odpalanie-bmw.mp4 (720x1280, 9,7 s).
  video: {
    src: "/videos/zdalne-odpalanie-bmw.mp4",
    poster: "/videos/zdalne-odpalanie-bmw-poster.jpg",
    title: "Zdalne odpalanie BMW z fabrycznego kluczyka",
    description:
      "Zdalne uruchomienie silnika BMW fabrycznym kluczykiem po aktywacji funkcji Remote Engine Start (1CR).",
    caption: "Zdalne odpalanie BMW z fabrycznego kluczyka",
    uploadDate: "2026-11-30",
    duration: "PT10S",
  },

  about: {
    title: "Czym jest BMW Remote Engine Start (1CR)?",
    paragraphs: [
      "1CR to kod fabrycznej opcji BMW: zdalne uruchamianie silnika. Włączasz silnik z kluczyka, a klimatyzacja lub ogrzewanie przygotowuje wnętrze, zanim wsiądziesz.",
      "To funkcja oprogramowania BMW, nie dodatkowy moduł. Aktywacja to kodowanie sterowników, ale tylko w autach, które mają odpowiednią elektronikę.",
    ],
    keyTitle: "Fabryczny kluczyk",
    keyText:
      "Silnik uruchamiasz oryginalnym kluczykiem, bez dodatkowego pilota. Sposób użycia różni się między modelami, więc pokażemy go po aktywacji.",
    benefitsTitle: "Korzyści",
    benefits: [
      { title: "Ciepło zimą, chłodno latem", text: "Wnętrze jest gotowe, zanim wsiądziesz." },
      { title: "Bez dodatkowych urządzeń", text: "Działa z fabrycznym kluczykiem." },
      { title: "Rozwiązanie producenta", text: "Funkcja BMW z fabrycznymi zabezpieczeniami." },
    ],
  },

  how: {
    title: "Jak działa zdalne odpalanie BMW?",
    lead: "Szczegóły zależą od modelu i oprogramowania.",
    steps: [
      { title: "Polecenie z kluczyka", text: "Zamknięte auto w zasięgu kluczyka." },
      { title: "Auto sprawdza warunki", text: "Bez spełnienia warunków producenta silnik nie ruszy." },
      { title: "Wnętrze się przygotowuje", text: "Silnik pracuje, działa klimatyzacja lub ogrzewanie." },
      { title: "Automatyczne wyłączenie", text: "Jeśli nie ruszysz, silnik sam się wyłączy." },
    ],
    note: "W wielu nowszych BMW silnik wyłącza się po ok. 15 minutach. Dokładny czas zależy od modelu.",
  },

  compat: {
    title: "Które BMW można zdalnie odpalać?",
    lead: "Nie każde. Sam model nie wystarczy, bo decyduje kilka czynników:",
    factors: [
      { title: "Generacja", text: "Głównie nowsze BMW z odpowiednią elektroniką." },
      { title: "Rocznik", text: "Oprogramowanie zmieniało się w trakcie produkcji." },
      { title: "Silnik", text: "W części wersji, np. niektórych dieslach, może być niedostępne." },
      { title: "Wyposażenie", text: "Wymagana automatyczna skrzynia biegów." },
      { title: "Sterowniki", text: "Decyduje moduł nadwozia (BDC) i jego oprogramowanie." },
      { title: "Rynek pochodzenia", text: "Auta z USA i Europy mają inną specyfikację." },
    ],
    afterNote: "Każde BMW sprawdzamy indywidualnie, najlepiej po VIN. Jeśli się nie da, powiemy wprost.",
    cta: "Sprawdź swoje BMW",
  },

  process: {
    title: "Jak wygląda realizacja?",
    steps: [
      { title: "Kontakt", text: "Telefon, WhatsApp lub formularz." },
      { title: "Dane auta", text: "Model, rocznik, silnik, najlepiej VIN." },
      { title: "Weryfikacja", text: "Sprawdzamy, czy 1CR da się aktywować." },
      { title: "Zakres i cena", text: "Ustalamy przed realizacją." },
      { title: "Realizacja", text: "Kodujemy i pokazujemy, jak używać." },
    ],
  },

  why: {
    title: "Dlaczego ADMIC GARAGE?",
    items: [
      { title: "Specjalizacja w kodowaniu", text: "BMW, MINI, VAG i Mercedes-Benz." },
      { title: "Sprawdzenie auta", text: "Najpierw weryfikacja, potem obietnice." },
      { title: "Kontakt przed realizacją", text: "Zakres i cenę znasz z góry." },
      {
        title: "Kraków i okolice",
        text: "Także Wadowice i Kalwaria Zebrzydowska, gdzie mamy bazę.",
      },
    ],
  },

  faqTitle: "Najczęstsze pytania",
  faq: [
    {
      question: "Co oznacza kod BMW 1CR?",
      answer: "To kod fabrycznej opcji BMW Remote Engine Start, czyli zdalnego uruchamiania silnika.",
    },
    {
      question: "Czy każde BMW można zdalnie odpalać?",
      answer:
        "Nie. Zależy to od generacji, rocznika, silnika, wyposażenia (m.in. automatycznej skrzyni), sterowników i rynku pochodzenia. Sprawdzamy każde auto osobno.",
    },
    {
      question: "Czy potrzebuję specjalnego kluczyka?",
      answer: "Zwykle nie. W obsługiwanych autach działa fabryczny kluczyk. Potwierdzamy to przy sprawdzeniu auta.",
    },
    {
      question: "Czy funkcję można aktywować w BMW sprowadzonym z USA?",
      answer: "To zależy od auta. Specyfikacja z USA różni się od europejskiej, więc sprawdzamy to po VIN.",
    },
    {
      question: "Jak sprawdzić kompatybilność samochodu?",
      answer: "Wyślij model, rocznik i silnik, najlepiej z VIN (pole E w dowodzie rejestracyjnym). Resztę sprawdzimy my.",
    },
    {
      question: "Ile kosztuje aktywacja?",
      answer: `Cenę podajemy po sprawdzeniu auta, przed realizacją. Zadzwoń: ${site.phone}.`,
    },
    {
      question: "Ile trwa realizacja?",
      answer: "Zależy od auta. Czas podamy razem z ceną.",
    },
    {
      question: "Czy funkcja działa z oryginalnego pilota?",
      answer: "Tak, w obsługiwanych autach silnik uruchamia się oryginalnym kluczykiem BMW.",
    },
  ] satisfies FaqItem[],

  contact: {
    title: "Sprawdź swoje BMW",
    points: [
      "Sprawdzimy, czy 1CR da się aktywować.",
      "Oddzwonimy przed ustaleniem czegokolwiek.",
      "Zapytanie do niczego nie zobowiązuje.",
    ],
  },

  form: {
    title: "Sprawdź moje BMW",
    lead: "Oddzwonimy z odpowiedzią.",
    submit: "Wyślij zapytanie",
    afterNote: "Wysłanie formularza nie jest zamówieniem.",
  },
};

export const remoteStartWhatsappHref = `${site.whatsappHref.split("?")[0]}?text=${encodeURIComponent(
  "Cześć, chcę sprawdzić, czy w moim BMW da się aktywować zdalne odpalanie (1CR). Model, rocznik, silnik: "
)}`;
