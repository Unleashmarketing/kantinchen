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
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function formatBlogDate(iso: string): string {
  const [y, m, d] = iso.split("-");
  return `${d}.${m}.${y}`;
}
