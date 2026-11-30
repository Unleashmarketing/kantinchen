export interface BlogSection {
  heading: string;
  paragraphs: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  /** ISO date, e.g. 2026-11-30 */
  date: string;
  readingMinutes: number;
  img: string;
  imgAlt: string;
  excerpt: string;
  /** Short answer shown highlighted at the top of the article */
  summary: string;
  intro: string;
  sections: BlogSection[];
  faqTitle: string;
  faq: { q: string; a: string }[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "ideen-firmen-weihnachtsfeier-foodtruck",
    title: "Weihnachtsfeier auf dem Firmenhof: gemeinsam feiern mit Foodtruck",
    category: "Firmenevents",
    date: "2026-11-30",
    readingMinutes: 4,
    img: "/img/Kantinchen10.jpeg",
    imgAlt: "Laras Kantinchen Foodtruck am Abend",
    excerpt:
      "Zum Jahresabschluss muss es nicht immer ins Restaurant gehen. Wie aus dem eigenen Firmengelände ein gemütlicher Treffpunkt wird – mit frischem Essen vom Foodtruck und Zeit füreinander.",
    summary:
      "Eine Firmen-Weihnachtsfeier mit Foodtruck verbindet gutes Essen mit einer ungezwungenen Atmosphäre. Auf dem eigenen Gelände lässt sich der Arbeitstag gemeinsam ausklingen – wenn Platz, Wetterschutz und Ablauf vorher gut abgestimmt sind.",
    intro:
      "Das letzte Projekt ist geschafft, die letzten Termine stehen noch im Kalender und irgendwo zwischen Jahresendspurt und Urlaub soll auch das Team zusammenkommen. Dafür braucht es nicht unbedingt einen großen Festsaal. Vielleicht ist der richtige Ort schon da: euer Firmenhof. Mit Laras Kantinchen wird aus dem vertrauten Platz ein Treffpunkt zum Essen, Reden und Feiern. Diese Gedanken helfen euch bei der Planung.",
    sections: [
      {
        heading: "Vom Arbeitsort zum Treffpunkt",
        paragraphs: [
          "Wo morgens noch geparkt oder angeliefert wird, kann am Abend Platz für eine Weihnachtsfeier sein. Unser Oldtimer-Foodtruck bringt einen neuen Mittelpunkt aufs Gelände. Rundherum entsteht Raum für Gespräche – auch mit Kolleginnen und Kollegen, denen man sonst nur kurz im Flur begegnet.",
          "Schaut euch den vorgesehenen Platz vorab gemeinsam an: Wie kommt der Truck dorthin? Wo können die Gäste stehen oder sitzen? Welche Wege müssen frei bleiben? Wenn diese Fragen geklärt sind, lässt sich der Rest viel entspannter planen.",
        ],
      },
      {
        heading: "Ein Menü, das zu eurem Team passt",
        paragraphs: [
          "Bei Laras Kantinchen steht gegrilltes Pastrami im Mittelpunkt – zum Beispiel als Harry, Sally oder Maxi. Für einen winterlichen Abend ist auch Raclette eine schöne Wahl. Statt einfach ein Standardmenü zu übernehmen, stimmen wir das Angebot mit euch ab.",
          "Fragt vorher im Team nach unterschiedlichen Essenswünschen und Unverträglichkeiten und gebt sie bei der Anfrage mit an. So können wir gemeinsam besprechen, welche Auswahl zu euren Gästen passt. Und wenn zum Abschluss noch etwas Süßes gewünscht ist, können Cupcakes das Menü ergänzen.",
        ],
      },
      {
        heading: "Gemütlich wird es nicht nur durch Lichterketten",
        paragraphs: [
          "Ein beleuchteter Truck, ein paar geschmückte Tische und dezente Musik können dem Firmenhof eine ganz andere Stimmung geben. Im Dezember zählt aber vor allem, dass sich eure Gäste wohlfühlen: Denkt neben der Dekoration auch an einen geschützten Aufenthaltsbereich und ausreichend Sitzmöglichkeiten.",
          "Überlegt euch außerdem eine Lösung für Regen oder kalten Wind. Ein überdachter Bereich oder ein nahe gelegener Innenraum kann die Feier angenehm ergänzen. Welche Aufstellung vor Ort sinnvoll ist, besprecht ihr am besten schon bei der Planung.",
        ],
      },
      {
        heading: "Dem Abend einen Rahmen geben – und dann Luft lassen",
        paragraphs: [
          "Ein gemeinsamer Start hilft, damit die Feier nicht zwischen letzten E-Mails und Telefonaten untergeht. Legt eine Uhrzeit fest, zu der ihr euch trefft, und stimmt mit uns ab, wann das Essen beginnt. Danach darf der Abend ruhig ohne enges Programm weitergehen.",
          "Wer möchte, kann einen kurzen Jahresrückblick einbauen oder ein paar Fotos aus dem Teamalltag zeigen. Eine lange Ansprache ist dafür nicht nötig. Oft sind gerade die Gespräche beim Essen das, wofür im Arbeitsalltag zu wenig Zeit bleibt.",
        ],
      },
      {
        heading: "Die kleinen Organisationsfragen früh klären",
        paragraphs: [
          "Datum, Ort und ungefähre Gästezahl sind ein guter Anfang für eure Anfrage. Hilfreich sind außerdem der gewünschte Zeitrahmen und Informationen zum Stellplatz. Benennt im Team eine Ansprechperson, bei der die Absprachen zusammenlaufen.",
          "Auch die Getränke gehören auf die Planungsliste. Bei uns könnt ihr neben dem Foodtruck einen Getränke- und Kühlwagen anfragen. Klärt rechtzeitig, was ihr selbst organisiert und was wir übernehmen sollen – dann gibt es am Abend weniger offene Fragen.",
        ],
      },
      {
        heading: "Ein Jahresabschluss, der sich nach eurem Team anfühlt",
        paragraphs: [
          "Ob ihr nach Feierabend noch zwei Stunden zusammenbleibt oder einen längeren Abend plant: Die Weihnachtsfeier muss zu euch passen. Nicht jedes Team braucht Spiele, ein Motto oder ein großes Unterhaltungsprogramm. Gutes Essen und ein bewusst freigehaltener Termin können schon viel ausmachen.",
          "Wenn ihr euren Jahresabschluss mit Laras Kantinchen feiern möchtet, schickt uns eure Eckdaten. Gemeinsam schauen wir, wie unser Foodtruck zu eurer Weihnachtsfeier passt.",
        ],
      },
    ],
    faqTitle: "Was ihr für eure Weihnachtsfeier wissen müsst",
    faq: [
      { q: "Für wie viele Gäste?", a: "Wir kommen ab 45 Personen zu euch." },
      {
        q: "Was kostet das?",
        a: "Ihr bekommt einen transparenten Festpreis pro Person – ohne versteckte Kosten.",
      },
      {
        q: "Wo seid ihr unterwegs?",
        a: "In Mannheim, Heidelberg und der gesamten Rhein-Neckar-Region.",
      },
      {
        q: "Wann sollten wir anfragen?",
        a: "So früh wie möglich, vor allem für Freitage und Samstage im Dezember.",
      },
    ],
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function formatBlogDate(iso: string): string {
  const [y, m, d] = iso.split("-");
  return `${d}.${m}.${y}`;
}
