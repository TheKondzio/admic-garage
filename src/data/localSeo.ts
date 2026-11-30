import type { FaqItem } from "@/types";

export type AreaStatus = "siedziba" | "priorytet" | "regularnie" | "po uzgodnieniu";

export type LocalSeoPage = {
  slug: string; // pełny segment URL, np. "detailing-i-kodowanie-wadowice"
  city: string;
  areaStatus: AreaStatus;
  metaTitle: string;
  metaDescription: string;
  heroTitle: string;
  heroSubtitle: string;
  intro: string[];
  faq: FaqItem[];
};

// UWAGA (decyzja redakcyjna): treść mówi o "kodowaniu samochodowym", a nie
// wyłącznie o BMW i MINI, mimo że tak sformułowano briefing — serwis
// kodowanie-samochodowe obejmuje realnie 4 marki (BMW, MINI, VAG,
// Mercedes-Benz), a wcześniej w tym projekcie celowo usunięto sformułowania
// sugerujące obsługę wyłącznie BMW/MINI. Zachowuję tu spójność z resztą
// strony, żeby nie wprowadzić z powrotem tego samego problemu.
//
// Lista miast była kilka razy korygowana na prośbę klienta — Oświęcim,
// Zator i Bielsko-Biała zostały zastąpione Wieliczką, Myślenicami i Tarnowem.
// Stare adresy przekierowują (next.config.mjs), żeby nic nie kończyło się 404.
// W listopadzie 2026 doszły Andrychów, Oświęcim, Olkusz i Nowy Targ (Oświęcim
// wrócił jako pełna podstrona; jego przekierowanie usunięto).
//
// Każde miasto ma własny wstęp i własne FAQ (położenie, trasa dojazdu), żeby
// podstrony nie były kopiami różniącymi się tylko nazwą miasta — takie
// strony Google traktuje jako „doorway pages” i obniża ich pozycje.

export const localSeoPages: LocalSeoPage[] = [
  {
    slug: "detailing-i-kodowanie-krakow",
    city: "Kraków",
    areaStatus: "priorytet",
    metaTitle: "Detailing i kodowanie samochodowe Kraków",
    metaDescription:
      "Kodowanie samochodowe i mycie detailingowe w Krakowie — dojazd do klienta. Sprawdź ofertę ADMIC GARAGE.",
    heroTitle: "Detailing i kodowanie samochodowe w Krakowie",
    heroSubtitle: "Kraków i okolice to nasz priorytet — obsługujemy tu klientów z dojazdem pod wskazany adres.",
    intro: [
      "Jeśli szukasz kodowania samochodowego lub mycia detailingowego w Krakowie, to nasz główny obszar działania — obsługujemy tu klientów z dojazdem pod wskazany adres.",
      "Obie usługi wykonujemy z dojazdem — przyjeżdżamy pod Twój dom, biuro lub parking w dogodnym dla Ciebie miejscu na terenie Krakowa i okolic.",
    ],
    faq: [
      {
        question: "Jak szybko możecie dojechać do mnie w Krakowie?",
        answer: "Kraków to nasz główny obszar działania. Termin ustalamy indywidualnie — zadzwoń lub napisz, a sprawdzimy najbliższy wolny termin.",
      },
      {
        question: "Czy dojazd na terenie Krakowa jest dodatkowo płatny?",
        answer: "Warunki dojazdu, w tym ewentualny koszt, potwierdzamy przy ustalaniu wyceny — zależą od lokalizacji i zakresu usługi.",
      },
      {
        question: "Czy mogę zamówić kodowanie i detailing w jednej wizycie?",
        answer: "Tak, jeśli zakres obu usług na to pozwala, możemy je zrealizować podczas jednej wizyty — powiedz nam o tym przy pierwszym kontakcie.",
      },
    ],
  },
  {
    slug: "detailing-i-kodowanie-wadowice",
    city: "Wadowice",
    areaStatus: "regularnie",
    metaTitle: "Detailing i kodowanie samochodowe Wadowice",
    metaDescription:
      "Kodowanie samochodowe i mycie detailingowe w Wadowicach — dojazd do klienta, blisko naszej bazy w Kalwarii Zebrzydowskiej.",
    heroTitle: "Detailing i kodowanie samochodowe w Wadowicach",
    heroSubtitle: "Wadowice leżą blisko naszej bazy w Kalwarii Zebrzydowskiej — dojeżdżamy tu regularnie.",
    intro: [
      "Wadowice leżą blisko naszej bazy w Kalwarii Zebrzydowskiej, więc dojazd jest krótki.",
      "Oferujemy zarówno kodowanie samochodowe (aktywacja ukrytych funkcji, CarPlay, diagnostyka), jak i mycie detailingowe z praniem tapicerki — z dojazdem pod wskazany adres.",
    ],
    faq: [
      {
        question: "Czy w Wadowicach dojazd jest szybszy niż w dalszych lokalizacjach?",
        answer: "Wadowice sąsiadują z naszą bazą w Kalwarii Zebrzydowskiej, więc dojazd jest krótszy niż do dalszych lokalizacji. Termin ustalamy indywidualnie.",
      },
      {
        question: "Jakie marki obsługujecie w ramach kodowania?",
        answer: "Kodowanie wykonujemy dla BMW, MINI, aut z grupy VAG oraz Mercedes-Benz. Zakres funkcji zależy od modelu i zastosowanej elektroniki.",
      },
      {
        question: "Czy mogę zamówić samo pranie tapicerki, bez pełnego detailingu?",
        answer: "Tak, pranie tapicerki wykonujemy też jako samodzielną usługę, bez konieczności zamawiania pełnego zakresu mycia detailingowego.",
      },
    ],
  },
  {
    slug: "detailing-i-kodowanie-kalwaria-zebrzydowska",
    city: "Kalwaria Zebrzydowska",
    areaStatus: "siedziba",
    metaTitle: "Detailing i kodowanie samochodowe Kalwaria Zebrzydowska",
    metaDescription:
      "Kodowanie samochodowe i mycie detailingowe w Kalwarii Zebrzydowskiej — tu mieści się nasza baza. Dojazd pod wskazany adres.",
    heroTitle: "Detailing i kodowanie samochodowe w Kalwarii Zebrzydowskiej",
    heroSubtitle: "Kalwaria Zebrzydowska to nasza baza — tu masz nas najbliżej.",
    intro: [
      "Kalwaria Zebrzydowska to miejsce, z którego wyruszamy na każdy dojazd — jeśli mieszkasz w okolicy, dojazd do Ciebie jest najkrótszy.",
      "Wykonujemy tu zarówno kodowanie samochodowe, jak i mycie detailingowe — z dojazdem pod wskazany adres.",
    ],
    faq: [
      {
        question: "Czy dojazd do Kalwarii Zebrzydowskiej jest krótszy niż do innych miejscowości?",
        answer: "Tak — to nasza baza, więc dojazd jest tu najkrótszy. Termin i tak ustalamy indywidualnie.",
      },
      {
        question: "Czy przyjmujecie klientów stacjonarnie w Kalwarii Zebrzydowskiej?",
        answer: "Nie prowadzimy stacjonarnego punktu przyjęć — wszystkie usługi realizujemy z dojazdem pod wskazany adres, także tutaj.",
      },
      {
        question: "Jak umówić wizytę w Kalwarii Zebrzydowskiej?",
        answer: "Zadzwoń lub napisz przez formularz — podaj markę, model i rocznik auta oraz to, jakiej usługi potrzebujesz, a zaproponujemy termin.",
      },
    ],
  },
  {
    slug: "detailing-i-kodowanie-wieliczka",
    city: "Wieliczka",
    areaStatus: "po uzgodnieniu",
    metaTitle: "Detailing i kodowanie samochodowe Wieliczka",
    metaDescription:
      "Kodowanie samochodowe i mycie detailingowe w Wieliczce — dojazd po wcześniejszym uzgodnieniu telefonicznym. Sprawdź ofertę ADMIC GARAGE.",
    heroTitle: "Detailing i kodowanie samochodowe w Wieliczce",
    heroSubtitle: "Do Wieliczki dojeżdżamy po wcześniejszym uzgodnieniu terminu.",
    intro: [
      "Wieliczka sąsiaduje z Krakowem — dojeżdżamy tu po wcześniejszym uzgodnieniu telefonicznym, często przy okazji wizyty w Krakowie i najbliższej okolicy.",
      "Zakres jest taki sam jak w Krakowie czy Wadowicach — kodowanie samochodowe oraz mycie detailingowe, z dojazdem pod wskazany adres.",
    ],
    faq: [
      {
        question: "Czy dojeżdżacie do Wieliczki?",
        answer: "Tak, po wcześniejszym uzgodnieniu telefonicznym — zadzwoń, ustalimy dogodny termin.",
      },
      {
        question: "Czy dojazd do Wieliczki wpływa na cenę usługi?",
        answer: "Warunki dojazdu poza główny obszar działania ustalamy indywidualnie przy wycenie — zależy od zakresu usługi i terminu.",
      },
      {
        question: "Czy w Wieliczce można zamówić tylko jedną z usług?",
        answer: "Tak, kodowanie i detailing można zamówić osobno — nie musisz korzystać z obu naraz.",
      },
    ],
  },
  {
    slug: "detailing-i-kodowanie-myslenice",
    city: "Myślenice",
    areaStatus: "po uzgodnieniu",
    metaTitle: "Detailing i kodowanie samochodowe Myślenice",
    metaDescription:
      "Kodowanie samochodowe i mycie detailingowe w Myślenicach — dojazd po wcześniejszym uzgodnieniu telefonicznym. Sprawdź ofertę ADMIC GARAGE.",
    heroTitle: "Detailing i kodowanie samochodowe w Myślenicach",
    heroSubtitle: "Do Myślenic dojeżdżamy po wcześniejszym uzgodnieniu terminu.",
    intro: [
      "Myślenice leżą niedaleko naszej bazy w Kalwarii Zebrzydowskiej — dojeżdżamy tu po wcześniejszym uzgodnieniu telefonicznym, często łącząc wizytę z inną realizacją w okolicy.",
      "Oferujemy zarówno kodowanie samochodowe, jak i mycie detailingowe — zakres i wycenę ustalamy indywidualnie po rozmowie.",
    ],
    faq: [
      {
        question: "Czy dojeżdżacie do Myślenic?",
        answer: "Tak, po wcześniejszym uzgodnieniu telefonicznym — zadzwoń, sprawdzimy najbliższy dogodny termin.",
      },
      {
        question: "Czy w Myślenicach można zamówić tylko detailing, bez kodowania?",
        answer: "Tak, każdą z usług można zamówić osobno — nie musisz korzystać z obu naraz.",
      },
      {
        question: "Jak wygląda ustalenie terminu w Myślenicach?",
        answer: "Podajesz nam markę, model i rocznik auta oraz to, czego potrzebujesz — na tej podstawie proponujemy termin i wycenę.",
      },
    ],
  },
  {
    slug: "detailing-i-kodowanie-tarnow",
    city: "Tarnów",
    areaStatus: "po uzgodnieniu",
    metaTitle: "Detailing i kodowanie samochodowe Tarnów",
    metaDescription:
      "Kodowanie samochodowe i mycie detailingowe w Tarnowie — dojazd po wcześniejszym uzgodnieniu telefonicznym. Sprawdź ofertę ADMIC GARAGE.",
    heroTitle: "Detailing i kodowanie samochodowe w Tarnowie",
    heroSubtitle: "Do Tarnowa dojeżdżamy po wcześniejszym uzgodnieniu terminu.",
    intro: [
      "Tarnów leży dalej od naszej bazy niż większość obsługiwanych miejscowości — dojeżdżamy tu po wcześniejszym uzgodnieniu telefonicznym, najlepiej z odpowiednim wyprzedzeniem.",
      "Zakres usług jest identyczny jak bliżej naszej bazy: kodowanie samochodowe oraz mycie detailingowe, z dojazdem pod wskazany adres.",
    ],
    faq: [
      {
        question: "Czy dojeżdżacie do Tarnowa?",
        answer: "Tak, po wcześniejszym uzgodnieniu telefonicznym — zadzwoń, ustalimy dogodny termin.",
      },
      {
        question: "Czy dojazd do Tarnowa wydłuża czas oczekiwania na termin?",
        answer: "Może się zdarzyć, że termin w dalszej lokalizacji trzeba dopasować do innych realizacji w okolicy — im wcześniej się odezwiesz, tym łatwiej to zaplanować.",
      },
      {
        question: "Czy w Tarnowie obsługujecie inne marki niż BMW i MINI?",
        answer: "Tak — kodujemy też auta z grupy VAG oraz Mercedes-Benz, a detailing wykonujemy niezależnie od marki.",
      },
    ],
  },
  {
    slug: "detailing-i-kodowanie-andrychow",
    city: "Andrychów",
    areaStatus: "po uzgodnieniu",
    metaTitle: "Detailing i kodowanie samochodowe Andrychów",
    metaDescription:
      "Kodowanie samochodowe (BMW, MINI, VAG, Mercedes), CarPlay, zdalne odpalanie BMW i mycie detailingowe w Andrychowie. Dojazd do klienta z powiatu wadowickiego.",
    heroTitle: "Detailing i kodowanie samochodowe w Andrychowie",
    heroSubtitle: "Andrychów to ten sam powiat co nasza baza — dojeżdżamy pod wskazany adres.",
    intro: [
      "Andrychów leży w powiecie wadowickim, tak jak nasza baza w Kalwarii Zebrzydowskiej, więc to dla nas bliski kierunek. Dojazd ustalamy telefonicznie.",
      "Na miejscu kodujemy auta (BMW, MINI, VAG, Mercedes-Benz), aktywujemy CarPlay i zdalne odpalanie BMW, a także wykonujemy mycie detailingowe z praniem tapicerki.",
    ],
    faq: [
      {
        question: "Czy dojeżdżacie do Andrychowa i okolic?",
        answer: "Tak. Andrychów i okoliczne miejscowości obsługujemy z dojazdem. Termin ustalamy telefonicznie.",
      },
      {
        question: "Czy w Andrychowie aktywujecie zdalne odpalanie BMW?",
        answer: "Tak, jeśli Twoje BMW obsługuje funkcję Remote Engine Start (1CR). Najpierw sprawdzamy auto, potem ustalamy cenę.",
      },
      {
        question: "Czy mogę połączyć kodowanie z myciem w jednej wizycie?",
        answer: "Tak, jeśli zakres obu usług na to pozwala. Powiedz o tym przy pierwszym kontakcie.",
      },
    ],
  },
  {
    slug: "detailing-i-kodowanie-oswiecim",
    city: "Oświęcim",
    areaStatus: "po uzgodnieniu",
    metaTitle: "Detailing i kodowanie samochodowe Oświęcim",
    metaDescription:
      "Kodowanie samochodowe, aktywacja CarPlay, zdalne odpalanie BMW i mycie detailingowe w Oświęcimiu. Dojazd do klienta po uzgodnieniu terminu.",
    heroTitle: "Detailing i kodowanie samochodowe w Oświęcimiu",
    heroSubtitle: "Do Oświęcimia i okolic dojeżdżamy po wcześniejszym uzgodnieniu terminu.",
    intro: [
      "Oświęcim to zachodni kierunek od naszej bazy w Kalwarii Zebrzydowskiej. Dojeżdżamy tu po uzgodnieniu terminu, obsługując też okoliczne miejscowości powiatu oświęcimskiego.",
      "Najczęściej chodzi o kodowanie: aktywację ukrytych funkcji, Apple CarPlay i zdalne odpalanie BMW. Wykonujemy też mycie detailingowe i pranie tapicerki.",
    ],
    faq: [
      {
        question: "Czy dojeżdżacie do Oświęcimia?",
        answer: "Tak, po wcześniejszym uzgodnieniu telefonicznym. Obsługujemy też okolice, np. Brzeszcze, Kęty czy Chełmek.",
      },
      {
        question: "Czy przed przyjazdem wiadomo, co da się zakodować w moim aucie?",
        answer: "W większości przypadków tak. Podaj markę, model i rocznik (najlepiej VIN), a sprawdzimy możliwości przed wizytą.",
      },
      {
        question: "Czy dojazd do Oświęcimia wpływa na cenę?",
        answer: "Warunki dojazdu ustalamy przy wycenie, zależnie od zakresu usługi i terminu.",
      },
    ],
  },
  {
    slug: "detailing-i-kodowanie-olkusz",
    city: "Olkusz",
    areaStatus: "po uzgodnieniu",
    metaTitle: "Detailing i kodowanie samochodowe Olkusz",
    metaDescription:
      "Kodowanie samochodowe, CarPlay, zdalne odpalanie BMW i mycie detailingowe w Olkuszu. Dojazd do klienta po uzgodnieniu terminu. ADMIC GARAGE.",
    heroTitle: "Detailing i kodowanie samochodowe w Olkuszu",
    heroSubtitle: "Do Olkusza dojeżdżamy po wcześniejszym uzgodnieniu terminu.",
    intro: [
      "Olkusz leży na północny zachód od Krakowa. Dojeżdżamy tu po uzgodnieniu terminu, najlepiej z wyprzedzeniem, bo wizyty planujemy razem z innymi realizacjami w okolicy.",
      "W zakresie mamy kodowanie samochodowe (BMW, MINI, VAG, Mercedes-Benz), aktywację CarPlay i zdalnego odpalania BMW oraz mycie detailingowe.",
    ],
    faq: [
      {
        question: "Czy dojeżdżacie do Olkusza?",
        answer: "Tak, po wcześniejszym uzgodnieniu telefonicznym. Im wcześniej się odezwiesz, tym łatwiej zaplanować termin.",
      },
      {
        question: "Czy obsługujecie miejscowości wokół Olkusza?",
        answer: "Tak, np. Bukowno, Wolbrom czy Klucze. Dojazd ustalamy indywidualnie.",
      },
      {
        question: "Jak przygotować się do wizyty?",
        answer: "Podaj markę, model, rocznik i najlepiej VIN. Sprawdzimy, co da się aktywować, zanim przyjedziemy.",
      },
    ],
  },
  {
    slug: "detailing-i-kodowanie-nowy-targ",
    city: "Nowy Targ",
    areaStatus: "po uzgodnieniu",
    metaTitle: "Detailing i kodowanie samochodowe Nowy Targ",
    metaDescription:
      "Kodowanie samochodowe, CarPlay, zdalne odpalanie BMW i mycie detailingowe w Nowym Targu i na Podhalu. Dojazd do klienta po uzgodnieniu terminu.",
    heroTitle: "Detailing i kodowanie samochodowe w Nowym Targu",
    heroSubtitle: "Do Nowego Targu i na Podhale dojeżdżamy po wcześniejszym uzgodnieniu terminu.",
    intro: [
      "Nowy Targ to nasz kierunek na południe, przez Myślenice. Dojeżdżamy tu po uzgodnieniu terminu, łącząc wizyty z innymi realizacjami na Podhalu.",
      "Na Podhalu szczególnie przydaje się zdalne odpalanie BMW, bo zimą wsiadasz do ogrzanego auta. Kodujemy też inne funkcje, aktywujemy CarPlay i wykonujemy mycie detailingowe.",
    ],
    faq: [
      {
        question: "Czy dojeżdżacie do Nowego Targu?",
        answer: "Tak, po wcześniejszym uzgodnieniu telefonicznym. Obsługujemy też okolice, np. Rabkę-Zdrój czy Szaflary.",
      },
      {
        question: "Czy zdalne odpalanie da się aktywować w każdym BMW?",
        answer: "Nie. Zależy od generacji, silnika, wyposażenia i oprogramowania auta. Sprawdzamy to przed przyjazdem.",
      },
      {
        question: "Jak długo trzeba czekać na termin?",
        answer: "Przy dalszych lokalizacjach termin dopasowujemy do innych realizacji w okolicy. Odezwij się z wyprzedzeniem.",
      },
    ],
  },
];

export function getLocalSeoPageBySlug(slug: string): LocalSeoPage | undefined {
  return localSeoPages.find((p) => p.slug === slug);
}
