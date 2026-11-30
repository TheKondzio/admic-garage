import type { Service, ServiceOption } from "@/types";

// Jedna usługa = jeden obiekt. `confirmed: true` renderuje pełną podstronę
// przez ServicePageTemplate. `confirmed: false` renderuje uczciwy placeholder
// (ServiceComingSoon) zamiast wymyślonej treści.
//
// STRUKTURA (przebudowana): 3 główne, potwierdzone kategorie — mycie
// detailingowe, kodowanie samochodowe (z podziałem na marki) i multimedia &
// retrofit — plus usługi lakiernicze/foliowanie jako "pozostałe", do
// potwierdzenia. Wcześniejszy podział na 5 osobnych usług (detailing +
// pranie tapicerki jako oddzielna pozycja; kodowanie ograniczone do BMW/MINI;
// CarPlay i retrofit jako dwie osobne usługi) nie odzwierciedlał realnej
// oferty — pranie tapicerki to element mycia detailingowego, a kodowanie
// obejmuje też VAG i Mercedes-Benz, nie tylko BMW/MINI.
//
// Kolejność w tej tablicy = kolejność kafli na homepage i w /uslugi.

export const services: Service[] = [
  // ============================ MYCIE DETAILINGOWE ==========================
  {
    slug: "mycie-detailingowe",
    group: "detailing",
    icon: "detailing",
    navLabel: "Mycie detailingowe",
    confirmed: true,

    tileTitle: "Mycie detailingowe",
    tileDescription: "Mycie, pielęgnacja wnętrza i pranie tapicerki.",
    tileImage: "/images/mycie_main.JPEG", // ścieżka np. "/images/services/mycie-detailingowe-tile.jpg"

    heroTitle: "Mycie detailingowe",
    heroImage: "", // ścieżka np. "/images/services/mycie-detailingowe-hero.jpg"
    heroSubtitle: "Mycie detailingowe, kompleksowe czyszczenie wnętrza oraz pranie tapicerki.",
    metaTitle: "Mycie detailingowe Kraków — wnętrze i tapicerka",
    metaDescription:
      "Mycie detailingowe w Krakowie i okolicach: mycie zewnętrzne, czyszczenie wnętrza, pranie tapicerki, pielęgnacja skóry, czyszczenie felg. Dojazd do klienta.",

    intro: [
      "Mycie karoserii, czyszczenie wnętrza i pranie tapicerki w jednej wizycie, z dojazdem do Ciebie. Możesz też zamówić samo pranie tapicerki.",
    ],
    whatWeDo: [
      "Mycie ręczne zewnętrzne i mycie silnika",
      "Odkurzanie i czyszczenie wnętrza",
      "Pranie tapicerki, foteli i podsufitki",
      "Pielęgnacja skóry i ozonowanie wnętrza",
      "Czyszczenie felg i opon",
      "Usuwanie nieprzyjemnych zapachów",
    ],
    process: [
      { step: 1, title: "Zakres", description: "Pełne mycie czy np. samo pranie tapicerki." },
      { step: 2, title: "Wycena", description: "Zależnie od stanu i wielkości auta." },
      { step: 3, title: "Termin", description: "Dojeżdżamy do Ciebie." },
      { step: 4, title: "Realizacja", description: "Wykonujemy uzgodniony zakres." },
    ],
    priceNote: "Wycena indywidualna, zależnie od zakresu i stanu auta.",
    faq: [
      {
        question: "Czy można zamówić samo pranie tapicerki?",
        answer: "Tak. Pranie tapicerki jest częścią mycia detailingowego, ale możesz zamówić je osobno.",
      },
      {
        question: "Czy dojeżdżacie do klienta?",
        answer: "Tak. Kraków i okolice, Wadowice i okolice Kalwarii Zebrzydowskiej.",
      },
      {
        question: "Ile to trwa?",
        answer: "Zależy od auta i zakresu. Czas podajemy przy wycenie.",
      },
    ],
    relatedSlugs: ["kodowanie-samochodowe", "multimedia-retrofit"],
  },

  // ========================= KODOWANIE SAMOCHODOWE ==========================
  {
    slug: "kodowanie-samochodowe",
    group: "digital",
    icon: "code",
    navLabel: "Kodowanie samochodowe",
    confirmed: true,

    tileTitle: "Kodowanie samochodowe",
    tileDescription: "BMW • MINI • VAG • Mercedes-Benz",
    tileImage: "/images/kodowanie_main.JPEG", // ścieżka np. "/images/services/kodowanie-samochodowe-tile.jpg"

    heroTitle: "Kodowanie samochodowe",
    heroImage: "", // ścieżka np. "/images/services/kodowanie-samochodowe-hero.jpg"
    heroSubtitle: "Odblokuj funkcje, które już znajdują się w Twoim samochodzie — BMW, MINI, VAG i Mercedes-Benz.",
    metaTitle: "Kodowanie samochodowe Kraków — BMW, MINI, VAG",
    metaDescription:
      "Kodowanie samochodowe w Krakowie i okolicach: BMW, MINI, VAG i Mercedes-Benz. Ukryte funkcje, CarPlay, diagnostyka. Sprawdź możliwości swojego auta.",

    intro: [
      "Kodowanie włącza funkcje, które producent wbudował w auto, ale nie aktywował. To zmiana ustawień w sterownikach, bez ingerencji mechanicznej.",
    ],
    subSectionsHeading: "Marki i systemy",
    subSections: [
      {
        id: "bmw-mini",
        title: "BMW & MINI",
        description: "Najszerszy zakres. Jednostki NBT, NBT EVO, MGU i CIC.",
        items: [
          "Aktywacja Apple CarPlay / Android Auto",
          "Ukryte funkcje fabryczne (m.in. digital speedometer, video in motion)",
          "Zdalne odpalanie silnika — Remote Engine Start 1CR (zależnie od auta)",
          "Kodowanie jednostek multimedialnych",
          "Retrofity i konwersje modułów",
        ],
      },
      {
        id: "vag",
        title: "VAG",
        description: "Volkswagen, Audi, Škoda i SEAT.",
        items: [
          "Aktywacja ukrytych funkcji fabrycznych",
          "Kodowanie modułów elektroniki",
          "Diagnostyka i odczyt błędów",
        ],
      },
      {
        id: "mercedes-benz",
        title: "Mercedes-Benz",
        description: "Funkcje fabryczne dostępne w elektronice Mercedes-Benz.",
        items: [
          "Aktywacja ukrytych funkcji fabrycznych",
          "Kodowanie modułów elektroniki",
          "Diagnostyka i odczyt błędów",
        ],
      },
    ],
    compatibilityNote:
      "Możliwości zależą od modelu, rocznika, wyposażenia i elektroniki. Każde auto sprawdzamy przed realizacją.",
    process: [
      { step: 1, title: "Dane auta", description: "Marka, model, rocznik." },
      { step: 2, title: "Sprawdzenie", description: "Mówimy wprost, co da się aktywować." },
      { step: 3, title: "Zakres i termin", description: "Wybierasz funkcje, umawiamy dojazd." },
      { step: 4, title: "Kodowanie", description: "Kodujemy i sprawdzamy działanie razem z Tobą." },
    ],
    priceNote: "Wycena indywidualna, po sprawdzeniu auta.",
    faq: [
      {
        question: "Czy kodujecie tylko BMW i MINI?",
        answer: "Nie. Kodujemy też VAG (Volkswagen, Audi, Škoda, SEAT) i Mercedes-Benz.",
      },
      {
        question: "Czy kodowanie jest bezpieczne?",
        answer:
          "Aktywujemy funkcje przewidziane przez producenta, profesjonalnym sprzętem. Jeśli auto jest na gwarancji, omów to z nami przed zleceniem.",
      },
      {
        question: "Skąd wiadomo, co da się aktywować w moim aucie?",
        answer: "Sprawdzamy to indywidualnie, telefonicznie lub na miejscu, przed wyceną.",
      },
    ],
    relatedSlugs: ["multimedia-retrofit", "mycie-detailingowe"],
    landings: [
      {
        href: "/carplay-i-kodowanie-bmw",
        title: "Masz BMW? Aktywacja CarPlay i zdalne kodowanie BMW",
        description: "Sprawdź, jak wygląda sprawdzenie kompatybilności Twojego BMW i zdalne kodowanie — krok po kroku, z formularzem.",
      },
      {
        href: "/zdalne-odpalanie-bmw",
        title: "Zdalne odpalanie BMW — aktywacja Remote Engine Start 1CR",
        description: "Uruchamianie silnika z fabrycznego kluczyka. Sprawdź, od czego zależy kompatybilność Twojego BMW.",
      },
    ],
  },

  // =========================== MULTIMEDIA & RETROFIT =========================
  {
    slug: "multimedia-retrofit",
    group: "digital",
    icon: "retrofit",
    navLabel: "Multimedia & Retrofit",
    confirmed: true,

    tileTitle: "Multimedia & Retrofit",
    tileDescription: "CarPlay • Android Auto • Retrofit • Wirtualne kokpity",
    tileImage: "/images/multimedia_main.JPEG", // ścieżka np. "/images/services/multimedia-retrofit-tile.jpg"

    heroTitle: "Multimedia & Retrofit",
    heroImage: "", // ścieżka np. "/images/services/multimedia-retrofit-hero.jpg"
    heroSubtitle: "CarPlay, Android Auto, nowe ekrany i wirtualne kokpity — modernizacja multimediów Twojego auta.",
    metaTitle: "Multimedia i retrofit Kraków — CarPlay i ekrany",
    metaDescription:
      "Montaż CarPlay/Android Auto, wymiana ekranu multimedialnego, wirtualny kokpit i retrofit. Kraków i okolice, dojazd do klienta.",

    intro: [
      "CarPlay i Android Auto, większe ekrany, cyfrowe liczniki i konwersja aut z USA. Rozwiązania sprzętowe, niezależnie od marki auta.",
    ],
    subSectionsHeading: "Co obejmuje ta usługa",
    subSections: [
      {
        id: "carplay",
        title: "CarPlay & Android Auto",
        description: "Box podłączany do oryginalnego ekranu. Dla aut bez aktywacji przez kodowanie.",
        items: [
          "Montaż boxu CarPlay / Android Auto",
          "Bez zmian w wyglądzie deski rozdzielczej",
          "Aktualizacje map i oprogramowania",
        ],
      },
      {
        id: "retrofit",
        title: "Retrofit",
        description: "Doposażenie dobierane do modelu auta.",
        items: [
          "Wymiana ekranu multimedialnego na większy",
          "Wirtualny kokpit / cyfrowe liczniki",
          "Konwersja auta z USA na polską specyfikację",
        ],
      },
    ],
    compatibilityNote: "Rozwiązanie dobieramy do modelu, rocznika i wyposażenia. Sprawdzamy to przed wyceną.",
    process: [
      { step: 1, title: "Model i rocznik", description: "Wstępnie oceniamy możliwości." },
      { step: 2, title: "Dobór i wycena", description: "Proponujemy rozwiązanie dla Twojego auta." },
      { step: 3, title: "Montaż", description: "Montujemy i konfigurujemy." },
      { step: 4, title: "Test", description: "Sprawdzamy działanie razem z Tobą." },
    ],
    priceNote: "Wycena indywidualna, zależnie od rozwiązania.",
    faq: [
      {
        question: "Czy CarPlay będzie działał w moim aucie?",
        answer:
          "Najczęściej tak, bo box montujemy niezależnie od marki. Jeśli auto obsługuje aktywację przez kodowanie, to tańsza opcja. Sprawdzamy obie.",
      },
      {
        question: "Czym to się różni od kodowania?",
        answer: "Kodowanie włącza CarPlay fabrycznie. Tutaj montujemy sprzęt: box, ekran lub wirtualny kokpit.",
      },
      {
        question: "Na czym polega konwersja auta z USA?",
        answer: "Na dopasowaniu auta do polskiej specyfikacji. Zakres ustalamy po sprawdzeniu egzemplarza.",
      },
    ],
    relatedSlugs: ["kodowanie-samochodowe", "mycie-detailingowe"],
    landings: [
      {
        href: "/carplay-i-kodowanie-bmw",
        title: "Masz BMW? Aktywacja CarPlay i zdalne kodowanie BMW",
        description: "Sprawdź, jak wygląda sprawdzenie kompatybilności Twojego BMW i zdalne kodowanie — krok po kroku, z formularzem.",
      },
    ],
  },
];

// ==================== USŁUGI WYŁĄCZONE (na żądanie) ========================
// Wyłączone na razie na prośbę klienta — nie chce jeszcze pokazywać sekcji
// "Pozostałe usługi" w nawigacji. Żeby przywrócić dowolną z nich: wklej jej
// obiekt z powrotem do tablicy `services` powyżej (przed zamykającym `];`).
// Automatycznie pojawi się wtedy w dropdownie nawigacji (pod etykietą
// "Pozostałe usługi"), w katalogu /uslugi i — jeśli ustawisz confirmed: true
// oraz uzupełnisz treść — jako pełna podstrona.
//
// {
//   slug: "korekta-lakieru",
//   group: "detailing",
//   icon: "detailing",
//   navLabel: "Korekta lakieru",
//   confirmed: false,
//   tileTitle: "Korekta lakieru",
//   tileDescription: "Usługa do potwierdzenia.",
// },
// {
//   slug: "zabezpieczenie-lakieru",
//   group: "detailing",
//   icon: "detailing",
//   navLabel: "Zabezpieczenie lakieru",
//   confirmed: false,
//   tileTitle: "Zabezpieczenie lakieru",
//   tileDescription: "Usługa do potwierdzenia.",
// },
// {
//   slug: "przyciemnianie-szyb",
//   group: "detailing",
//   icon: "detailing",
//   navLabel: "Przyciemnianie szyb",
//   confirmed: false,
//   tileTitle: "Przyciemnianie szyb",
//   tileDescription: "Usługa do potwierdzenia.",
// },
// {
//   slug: "folie-ochronne-ppf",
//   group: "detailing",
//   icon: "detailing",
//   navLabel: "Folie ochronne PPF",
//   confirmed: false,
//   tileTitle: "Folie ochronne PPF",
//   tileDescription: "Usługa do potwierdzenia.",
// },

export const confirmedServices = services.filter((s) => s.confirmed);

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export function getRelatedServices(service: Service, max = 3): Service[] {
  if (!service.relatedSlugs) return [];
  return service.relatedSlugs
    .map((slug) => getServiceBySlug(slug))
    .filter((s): s is Service => Boolean(s) && s!.confirmed)
    .slice(0, max);
}

// Lista rozwijana w formularzu kontaktowym (pełny formularz na /kontakt) —
// osobna od `services`, bo tu potrzebne są warianty i marki, których nie ma
// jako oddzielnych podstron, a nie każda usługa musi tu wystąpić.
export const serviceOptions: ServiceOption[] = [
  { value: "mycie-detailingowe", label: "Mycie detailingowe" },
  { value: "pranie-tapicerki", label: "Pranie tapicerki (samodzielnie)" },
  { value: "kodowanie-bmw-mini", label: "Kodowanie — BMW / MINI" },
  { value: "kodowanie-vag", label: "Kodowanie — VAG (VW / Audi / Škoda / SEAT)" },
  { value: "kodowanie-mercedes", label: "Kodowanie — Mercedes-Benz" },
  { value: "box-carplay", label: "Montaż boxu CarPlay / Android Auto" },
  { value: "wymiana-ekranu", label: "Wymiana ekranu multimedialnego" },
  { value: "wirtualny-kokpit", label: "Wirtualny kokpit / wymiana liczników" },
  { value: "konwersja-usa", label: "Konwersja auta z USA" },
  { value: "diagnostyka", label: "Diagnostyka" },
  { value: "inne", label: "Inne / nie wiem — doradźcie" },
];
