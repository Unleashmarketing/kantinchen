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
    title: "10 Ideen für deine Firmen-Weihnachtsfeier mit Foodtruck",
    category: "Firmenevents",
    date: "2026-11-30",
    readingMinutes: 4,
    img: "/img/Kantinchen10.jpeg",
    imgAlt: "Laras Kantinchen Foodtruck am Abend",
    excerpt:
      "Kein Festsaal, keine Sitzordnung: So wird die Weihnachtsfeier mit einem Oldtimer-Foodtruck auf dem Firmengelände zu einem Abend, über den das Team noch lange spricht.",
    summary:
      "Die Weihnachtsfeier, über die im Januar noch gesprochen wird, findet selten im Festsaal statt. Ein Oldtimer-Foodtruck auf dem Firmengelände, frisch gegrilltes Pastrami und ein lockeres Beisammensein bringen das Team dort zusammen, wo es das ganze Jahr arbeitet.",
    intro:
      "Hier sind zehn Ideen, die eine Firmen-Weihnachtsfeier mit Foodtruck besonders machen – und die sich ohne großen Aufwand umsetzen lassen.",
    sections: [
      {
        heading: "1. Der Truck kommt zu euch, nicht umgekehrt",
        paragraphs: [
          "Kein Saal, keine Anfahrt fürs Team, keine Sitzordnung. Wir rollen mit unserem Oldtimer-Foodtruck direkt auf euer Firmengelände. Ihr kümmert euch um eure Gäste, wir uns ums Essen.",
        ],
      },
      {
        heading: "2. Frisch zubereitet statt Warmhalteplatte",
        paragraphs: [
          "Bei uns wird direkt am Truck gegrillt. Jeder holt sich sein Essen frisch ab – und wer gerade erst aus dem letzten Meeting kommt, bekommt es genauso heiß wie alle anderen.",
        ],
      },
      {
        heading: "3. Pastrami als Hauptdarsteller",
        paragraphs: [
          "Gegrilltes Pastrami ist unsere Spezialität: als Harry, Sally oder Maxi. Das ist etwas anderes als das übliche Weihnachtsmenü – und genau deshalb bleibt es in Erinnerung.",
        ],
      },
      {
        heading: "4. Raclette für die Winterstimmung",
        paragraphs: [
          "Geschmolzener Käse passt in die kalte Jahreszeit wie kaum etwas anderes. Unser Raclette bringt Winterstimmung auf den Teller, ganz ohne Tischgrill und Abwasch.",
        ],
      },
      {
        heading: "5. Etwas für alle Geschmäcker",
        paragraphs: [
          "Im Team isst nicht jeder gleich. Neben Pastrami gehören zum Beispiel auch Curry und Raclette zu unserem Angebot. Das Menü stimmen wir vorab mit euch ab, damit für alle etwas dabei ist.",
        ],
      },
      {
        heading: "6. Süßes Finale mit Cupcakes",
        paragraphs: [
          "Zum Abschluss etwas Süßes: Unsere Cupcakes sind schnell in der Hand, sehen gut aus und machen die Runde, während man weiter zusammensteht.",
        ],
      },
      {
        heading: "7. Getränke gleich mit dabei",
        paragraphs: [
          "Bei uns bekommt ihr alles aus einer Hand – vom Foodtruck bis zum Getränke- und Kühlwagen. Ihr müsst also nicht mehrere Anbieter koordinieren.",
        ],
      },
      {
        heading: "8. Feiern unter der Woche",
        paragraphs: [
          "Freitage und Samstage im Dezember sind erfahrungsgemäß zuerst vergeben. Wer unter der Woche feiert, hat bessere Chancen auf den Wunschtermin – und viele Teams feiern ohnehin lieber direkt nach Feierabend.",
        ],
      },
      {
        heading: "9. Der Firmenhof wird zum kleinen Weihnachtsmarkt",
        paragraphs: [
          "Ein paar Stehtische, Lichterketten und ein Oldtimer-Truck als Mittelpunkt: Mehr braucht es nicht, damit aus dem Parkplatz ein Ort wird, an dem man gern noch bleibt.",
        ],
      },
      {
        heading: "10. Danke sagen, ohne Rede",
        paragraphs: [
          "Am Ende des Jahres geht es um Wertschätzung. Ein gutes Essen, frisch zubereitet und für alle gleich, sagt das manchmal deutlicher als jede Ansprache.",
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
  {
    slug: "foodtruck-hochzeit",
    title: "Foodtruck auf der Hochzeit: Entspannt feiern statt steifem Menü",
    category: "Hochzeiten",
    date: "2026-11-16",
    readingMinutes: 3,
    img: "/img/Kantinchen71.jpg",
    imgAlt: "Foodtruck Catering bei einer Hochzeit",
    excerpt:
      "Warum immer mehr Paare auf einen Foodtruck setzen – und worauf ihr bei der Planung achten solltet, damit das Essen zum Highlight eurer Feier wird.",
    summary:
      "Ein Foodtruck macht eure Hochzeit lockerer: Die Gäste essen, wann sie Hunger haben, stehen zusammen und kommen ins Gespräch. Und ein Oldtimer-Truck ist ganz nebenbei ein Hingucker auf jedem Foto.",
    intro:
      "Wir begleiten seit 2016 Hochzeiten in der Rhein-Neckar-Region. Das sind die Punkte, die aus unserer Erfahrung den Unterschied machen.",
    sections: [
      {
        heading: "Lockere Stimmung statt fester Sitzordnung",
        paragraphs: [
          "Bei einem gesetzten Menü sitzen eure Gäste stundenlang am selben Platz. Am Foodtruck mischt sich die Gesellschaft ganz von allein: Man holt sich etwas, bleibt stehen, kommt ins Gespräch.",
        ],
      },
      {
        heading: "Der Oldtimer als Teil der Deko",
        paragraphs: [
          "Unsere Foodtrucks sind Oldtimer – und passen damit genauso gut in den Weinberg wie in den Innenhof einer Eventlocation. Viele Paare planen den Truck bewusst als Fotomotiv mit ein.",
        ],
      },
      {
        heading: "Ein Menü, das zu euch passt",
        paragraphs: [
          "Das Menü planen wir individuell mit euch. Ob gegrilltes Pastrami, Raclette oder Cupcakes zum Dessert – ihr entscheidet, was zu euch und euren Gästen passt.",
        ],
      },
      {
        heading: "Hauptessen oder Mitternachtssnack",
        paragraphs: [
          "Ein Foodtruck kann das Hauptessen übernehmen oder später am Abend noch einmal für eine Stärkung sorgen. Sagt uns einfach, wie euer Tag ablaufen soll, dann finden wir die passende Lösung.",
        ],
      },
      {
        heading: "Alles aus einer Hand",
        paragraphs: [
          "Neben dem Foodtruck bringen wir auf Wunsch auch den Getränke- und Kühlwagen mit. So habt ihr einen Ansprechpartner weniger, um den ihr euch kümmern müsst.",
        ],
      },
    ],
    faqTitle: "Häufige Fragen zur Hochzeit mit Foodtruck",
    faq: [
      { q: "Ab wie vielen Gästen kommt ihr?", a: "Ab 45 Personen." },
      {
        q: "Wie wird abgerechnet?",
        a: "Mit einem Festpreis pro Person, den ihr vorab von uns bekommt.",
      },
      {
        q: "Wann sollten wir buchen?",
        a: "Sobald euer Termin steht. Beliebte Wochenenden in der Hochzeitssaison sind früh vergeben.",
      },
    ],
  },
  {
    slug: "foodtruck-mieten-checkliste",
    title: "Foodtruck mieten: Die Checkliste für dein Event",
    category: "Ratgeber",
    date: "2026-11-02",
    readingMinutes: 3,
    img: "/img/Kantinchen22.jpeg",
    imgAlt: "Oldtimer-Foodtruck von Laras Kantinchen bei Tag",
    excerpt:
      "Datum, Ort, Gästezahl – und dann? Mit diesen Punkten bist du auf deine Foodtruck-Anfrage bestens vorbereitet und bekommst schnell ein passendes Angebot.",
    summary:
      "Für ein Angebot reichen am Anfang drei Angaben: Datum, Ort und ungefähre Gästezahl. Alles Weitere klären wir gemeinsam.",
    intro:
      "Damit bei deinem Event alles rund läuft, lohnt es sich, ein paar Dinge früh zu bedenken. Diese Checkliste hilft dir dabei.",
    sections: [
      {
        heading: "1. Datum und Ort festlegen",
        paragraphs: [
          "Je früher der Termin steht, desto besser. Gerade in der Hochzeitssaison und vor Weihnachten sind beliebte Tage schnell vergeben.",
        ],
      },
      {
        heading: "2. Gästezahl grob schätzen",
        paragraphs: [
          "Eine ungefähre Zahl reicht für den Anfang. Wir kommen ab 45 Personen und rechnen mit einem Festpreis pro Person ab – so weißt du von Anfang an, womit du planen kannst.",
        ],
      },
      {
        heading: "3. Stellplatz und Zufahrt prüfen",
        paragraphs: [
          "Der Truck braucht einen Platz, an dem er stehen und den er gut anfahren kann. Schick uns am besten ein paar Fotos oder eine kurze Beschreibung der Location, dann klären wir alles Weitere direkt mit dir.",
        ],
      },
      {
        heading: "4. Menü abstimmen",
        paragraphs: [
          "Pastrami, Raclette, Curry, Cupcakes: Überleg dir, was zu deinem Anlass und deinen Gästen passt. Besondere Wünsche besprichst du am besten gleich bei der Anfrage mit uns.",
        ],
      },
      {
        heading: "5. An Getränke denken",
        paragraphs: [
          "Wenn du möchtest, bringen wir Getränke- und Kühlwagen gleich mit. Dann kommt alles aus einer Hand.",
        ],
      },
      {
        heading: "6. Ablauf planen",
        paragraphs: [
          "Wann sollen die Gäste essen? Gibt es Reden oder Programmpunkte? Ein grober Zeitplan hilft uns, pünktlich startklar zu sein.",
        ],
      },
    ],
    faqTitle: "Kurz und knapp",
    faq: [
      {
        q: "Was brauche ich für die Anfrage?",
        a: "Datum, Ort und ungefähre Gästezahl reichen für den Anfang.",
      },
      {
        q: "Für welche Anlässe kommt ihr?",
        a: "Für Hochzeiten, Firmenevents, Geburtstage, Weihnachtsfeiern und Festivals.",
      },
      {
        q: "In welcher Region seid ihr unterwegs?",
        a: "In Mannheim, Heidelberg und der Rhein-Neckar-Region.",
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
