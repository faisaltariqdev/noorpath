/**
 * Native-language parent landing pages (Finnish, Danish, Spanish, Italian, French).
 *
 * Honest framing: the page is written in the parent's language so families can
 * understand the offer; lessons themselves are taught in English (with Arabic
 * for Quran reading). Facts come from academyFacts (3 free 30-minute trials,
 * no credit card, 7-day refund, female tutors available).
 */

export interface NativeFaq {
  q: string;
  a: string;
}

export interface NativeLanguagePage {
  path: string;
  lang: string; // BCP 47 language of the page copy
  ogLocale: string;
  countrySlug: string; // English hub this page supports
  countryName: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  h1: string;
  intro: string;
  quickAnswerLabel: string;
  quickAnswer: string;
  sectionTitle: string;
  points: { title: string; text: string }[];
  stepsTitle: string;
  steps: string[];
  faqTitle: string;
  faqs: NativeFaq[];
  ctaTitle: string;
  ctaText: string;
  ctaButton: string;
  englishHubLabel: string;
  breadcrumbHome: string;
}

export const NATIVE_LANGUAGE_PAGES: NativeLanguagePage[] = [
  {
    path: "/koraanin-opetus-verkossa",
    lang: "fi",
    ogLocale: "fi_FI",
    countrySlug: "online-quran-classes-finland",
    countryName: "Suomi",
    metaTitle: "Koraanin opetus verkossa lapsille ja aikuisille | NoorPath",
    metaDescription:
      "Koraanin opetus verkossa Suomessa: henkilökohtaiset live-tunnit, naisopettaja pyydettäessä ja 3 ilmaista 30 minuutin kokeilutuntia ilman luottokorttia.",
    keywords: ["koraanin opetus verkossa", "koraanikoulu verkossa", "koraanin opetus lapsille", "koraanin lukeminen opettelu", "nainen koraanin opettaja"],
    h1: "Koraanin opetus verkossa lapsille ja aikuisille",
    intro:
      "NoorPath Academy tarjoaa henkilökohtaista Koraanin opetusta verkossa Suomessa asuville perheille. Tunnit ovat livenä yksi opettaja – yksi oppilas, ja ajat sovitaan Suomen aikaan koulun ja harrastusten jälkeen.",
    quickAnswerLabel: "Lyhyesti:",
    quickAnswer:
      "Koraanin opetus verkossa tarkoittaa, että oppilas opiskelee kotoa videoyhteydellä pätevän opettajan kanssa. Aloitamme tarvittaessa arabialaisista kirjaimista (Noorani Qaida) ja etenemme sujuvaan lukemiseen ja tajwidiin. Tunnit pidetään englanniksi. Voit kokeilla ensin 3 ilmaista 30 minuutin tuntia.",
    sectionTitle: "Miksi perheet valitsevat verkko-opetuksen",
    points: [
      { title: "Yksi opettaja, yksi oppilas", text: "Opettaja keskittyy vain lapseesi ja korjaa ääntämisen heti." },
      { title: "Sopii Suomen aikaan", text: "Ajat sovitaan EET/EEST-aikaan koulun, harrastusten ja viikonloppujen mukaan." },
      { title: "Naisopettaja pyydettäessä", text: "Tytöille, siskoille ja pienille lapsille on saatavilla naisopettajia." },
      { title: "Kaikille tasoille", text: "Vasta-alkajista Hifziin (ulkoa oppiminen) ja tajwidiin, 4-vuotiaista aikuisiin." },
    ],
    stepsTitle: "Näin pääset alkuun",
    steps: [
      "Täytä kokeiluaikalomake ja kerro lapsen ikä ja taso.",
      "Saat sopivan opettajan ehdotuksen Suomen ajassa.",
      "Kokeile 3 ilmaista 30 minuutin tuntia ilman luottokorttia.",
      "Jatka vain, jos opettaja ja aikataulu sopivat perheellesi.",
    ],
    faqTitle: "Usein kysyttyä",
    faqs: [
      { q: "Millä kielellä tunnit pidetään?", a: "Tunnit pidetään englanniksi ja Koraani luetaan arabiaksi. Opettaja selittää asiat yksinkertaisesti, myös aloittelijoille." },
      { q: "Onko kokeilu ilmainen?", a: "Kyllä. Saat 3 ilmaista 30 minuutin kokeilutuntia, eikä luottokorttia tarvita." },
      { q: "Voiko lapselle saada naisopettajan?", a: "Kyllä, naisopettajia on saatavilla tytöille ja pienille lapsille. Saatavuus vahvistetaan opettajan valinnan yhteydessä." },
      { q: "Mitä jos en ole tyytyväinen?", a: "Palvelulla on 7 päivän täysi palautuskäytäntö. Katso tarkat ehdot sivulta Palautus- ja peruutuskäytäntö." },
      { q: "Voiko aikuinen aloittaa alusta?", a: "Kyllä. Aikuiset voivat aloittaa arabialaisista kirjaimista omassa tahdissaan yksityistunneilla." },
    ],
    ctaTitle: "Varaa ilmaiset kokeilutunnit",
    ctaText: "3 ilmaista 30 minuutin tuntia, ei luottokorttia. Opettajan saatavuus vahvistetaan pyynnön jälkeen.",
    ctaButton: "Varaa ilmainen kokeilu →",
    englishHubLabel: "English: Online Quran Classes in Finland",
    breadcrumbHome: "Etusivu",
  },
  {
    path: "/online-koranundervisning",
    lang: "da",
    ogLocale: "da_DK",
    countrySlug: "online-quran-classes-denmark",
    countryName: "Danmark",
    metaTitle: "Online koranundervisning til børn og voksne | NoorPath",
    metaDescription:
      "Online koranundervisning i Danmark: personlig 1-til-1 undervisning live, kvindelig lærer på forespørgsel og 3 gratis prøvetimer på 30 minutter uden kreditkort.",
    keywords: ["online koranundervisning", "koranskole online", "koranundervisning børn", "lær at læse koranen", "kvindelig koranlærer"],
    h1: "Online koranundervisning til børn og voksne i Danmark",
    intro:
      "NoorPath Academy tilbyder personlig koranundervisning online til familier i Danmark. Undervisningen foregår live én lærer til én elev, på tidspunkter der passer efter skole og fritidsaktiviteter i dansk tid.",
    quickAnswerLabel: "Kort svar:",
    quickAnswer:
      "Online koranundervisning betyder, at eleven lærer hjemmefra via videoopkald sammen med en kvalificeret lærer. Vi starter om nødvendigt med de arabiske bogstaver (Noorani Qaida) og går videre til flydende læsning og tajwid. Undervisningen foregår på engelsk. Du kan først prøve 3 gratis prøvetimer på 30 minutter.",
    sectionTitle: "Hvorfor vælge familier online undervisning",
    points: [
      { title: "Én lærer, én elev", text: "Læreren fokuserer kun på dit barn og retter udtalen med det samme." },
      { title: "Tilpasset dansk tid", text: "Tiderne aftales i CET/CEST, også i hverdagsaftener og weekender." },
      { title: "Kvindelig lærer på forespørgsel", text: "Der er kvindelige lærere til piger, søstre og små børn." },
      { title: "Alle niveauer", text: "Fra begyndere til Hifz (udenadslære) og tajwid, fra 4 år og op til voksne." },
    ],
    stepsTitle: "Sådan kommer du i gang",
    steps: [
      "Udfyld prøvetidsformularen og fortæl om barnets alder og niveau.",
      "Du får et forslag til en passende lærer i dansk tid.",
      "Prøv 3 gratis prøvetimer på 30 minutter uden kreditkort.",
      "Fortsæt kun, hvis lærer og tidsplan passer til jeres familie.",
    ],
    faqTitle: "Ofte stillede spørgsmål",
    faqs: [
      { q: "Hvilket sprog foregår undervisningen på?", a: "Undervisningen foregår på engelsk, og Koranen reciteres på arabisk. Læreren forklarer enkelt, også for begyndere." },
      { q: "Er prøveperioden gratis?", a: "Ja. Du får 3 gratis prøvetimer på 30 minutter, og der kræves ikke kreditkort." },
      { q: "Kan mit barn få en kvindelig lærer?", a: "Ja, der er kvindelige lærere til piger og små børn. Tilgængelighed bekræftes, når læreren matches." },
      { q: "Hvad hvis jeg ikke er tilfreds?", a: "Der er en fuld refusionsordning på 7 dage. Se betingelserne på siden Refusions- og afbestillingspolitik." },
      { q: "Kan voksne starte forfra?", a: "Ja. Voksne kan starte med de arabiske bogstaver i eget tempo med privatundervisning." },
    ],
    ctaTitle: "Book gratis prøvetimer",
    ctaText: "3 gratis prøvetimer på 30 minutter, uden kreditkort. Lærerens tilgængelighed bekræftes efter din forespørgsel.",
    ctaButton: "Book gratis prøvetime →",
    englishHubLabel: "English: Online Quran Classes in Denmark",
    breadcrumbHome: "Forside",
  },
  {
    path: "/clases-de-coran-online",
    lang: "es",
    ogLocale: "es_ES",
    countrySlug: "online-quran-classes-spain",
    countryName: "España",
    metaTitle: "Clases de Corán online para niños y adultos | NoorPath",
    metaDescription:
      "Clases de Corán online en España: lecciones individuales en directo, profesora disponible bajo petición y 3 clases de prueba gratis de 30 minutos sin tarjeta.",
    keywords: ["clases de corán online", "clases de corán para niños", "aprender corán online", "profesora de corán", "curso de tajwid online"],
    h1: "Clases de Corán online para niños y adultos en España",
    intro:
      "NoorPath Academy ofrece clases de Corán online personalizadas para familias en España. Las lecciones son en directo, un profesor con un alumno, en horarios adaptados a la hora de España después del colegio y los fines de semana.",
    quickAnswerLabel: "Respuesta rápida:",
    quickAnswer:
      "Las clases de Corán online permiten aprender desde casa por videollamada con un profesor cualificado. Empezamos, si hace falta, con las letras árabes (Noorani Qaida) y avanzamos hasta la lectura fluida y el tajwid. Las clases se imparten en inglés. Puedes probar primero 3 clases gratis de 30 minutos.",
    sectionTitle: "Por qué las familias eligen las clases online",
    points: [
      { title: "Un profesor, un alumno", text: "El profesor se centra solo en tu hijo y corrige la pronunciación al instante." },
      { title: "Horario de España", text: "Las clases se acuerdan en CET/CEST, entre semana por la tarde o en fin de semana." },
      { title: "Profesora bajo petición", text: "Hay profesoras disponibles para niñas, hermanas y niños pequeños." },
      { title: "Todos los niveles", text: "Desde principiantes hasta Hifz (memorización) y tajwid, desde los 4 años hasta adultos." },
    ],
    stepsTitle: "Cómo empezar",
    steps: [
      "Rellena el formulario de clase de prueba e indica la edad y el nivel.",
      "Recibirás la propuesta de un profesor adecuado en hora de España.",
      "Prueba 3 clases gratis de 30 minutos, sin tarjeta de crédito.",
      "Continúa solo si el profesor y el horario te convienen.",
    ],
    faqTitle: "Preguntas frecuentes",
    faqs: [
      { q: "¿En qué idioma se imparten las clases?", a: "Las clases son en inglés y el Corán se recita en árabe. El profesor explica de forma sencilla, también a principiantes." },
      { q: "¿La prueba es gratuita?", a: "Sí. Tienes 3 clases de prueba gratis de 30 minutos y no se necesita tarjeta de crédito." },
      { q: "¿Puede mi hija tener una profesora?", a: "Sí, hay profesoras disponibles para niñas y niños pequeños. La disponibilidad se confirma al asignar profesor." },
      { q: "¿Y si no estoy satisfecho?", a: "Hay una política de reembolso completo de 7 días. Consulta las condiciones en la página de Política de reembolso y cancelación." },
      { q: "¿Pueden aprender los adultos desde cero?", a: "Sí. Los adultos pueden empezar con las letras árabes a su propio ritmo con clases privadas." },
    ],
    ctaTitle: "Reserva tus clases de prueba gratis",
    ctaText: "3 clases gratis de 30 minutos, sin tarjeta de crédito. La disponibilidad del profesor se confirma tras tu solicitud.",
    ctaButton: "Reservar prueba gratis →",
    englishHubLabel: "English: Online Quran Classes in Spain",
    breadcrumbHome: "Inicio",
  },
  {
    path: "/corsi-di-corano-online",
    lang: "it",
    ogLocale: "it_IT",
    countrySlug: "online-quran-classes-italy",
    countryName: "Italia",
    metaTitle: "Corsi di Corano online per bambini e adulti | NoorPath",
    metaDescription:
      "Corsi di Corano online in Italia: lezioni individuali dal vivo, insegnante donna su richiesta e 3 lezioni di prova gratuite da 30 minuti senza carta di credito.",
    keywords: ["corsi di corano online", "lezioni di corano online", "corano per bambini", "imparare a leggere il corano", "insegnante di corano donna"],
    h1: "Corsi di Corano online per bambini e adulti in Italia",
    intro:
      "NoorPath Academy offre lezioni di Corano online personalizzate per le famiglie in Italia. Le lezioni sono dal vivo, un insegnante per ogni allievo, in orari adatti all'ora italiana dopo la scuola e nel fine settimana.",
    quickAnswerLabel: "In breve:",
    quickAnswer:
      "I corsi di Corano online permettono di imparare da casa in videochiamata con un insegnante qualificato. Si parte, se serve, dalle lettere arabe (Noorani Qaida) fino alla lettura fluida e al tajwid. Le lezioni si tengono in inglese. Puoi provare prima 3 lezioni gratuite da 30 minuti.",
    sectionTitle: "Perché le famiglie scelgono le lezioni online",
    points: [
      { title: "Un insegnante, un allievo", text: "L'insegnante si concentra solo su tuo figlio e corregge subito la pronuncia." },
      { title: "Orari italiani", text: "Le lezioni si concordano in CET/CEST, nei pomeriggi o nel fine settimana." },
      { title: "Insegnante donna su richiesta", text: "Sono disponibili insegnanti donne per bambine, sorelle e bambini piccoli." },
      { title: "Tutti i livelli", text: "Dai principianti all'Hifz (memorizzazione) e al tajwid, dai 4 anni agli adulti." },
    ],
    stepsTitle: "Come iniziare",
    steps: [
      "Compila il modulo per la lezione di prova indicando età e livello.",
      "Riceverai la proposta di un insegnante adatto in ora italiana.",
      "Prova 3 lezioni gratuite da 30 minuti, senza carta di credito.",
      "Continua solo se insegnante e orario vanno bene alla tua famiglia.",
    ],
    faqTitle: "Domande frequenti",
    faqs: [
      { q: "In che lingua si tengono le lezioni?", a: "Le lezioni sono in inglese e il Corano viene recitato in arabo. L'insegnante spiega in modo semplice, anche ai principianti." },
      { q: "La prova è gratuita?", a: "Sì. Hai 3 lezioni di prova gratuite da 30 minuti e non serve la carta di credito." },
      { q: "Mia figlia può avere un'insegnante donna?", a: "Sì, ci sono insegnanti donne per bambine e bambini piccoli. La disponibilità viene confermata all'abbinamento." },
      { q: "E se non sono soddisfatto?", a: "Esiste una politica di rimborso completo entro 7 giorni. Consulta le condizioni nella pagina Politica di rimborso e cancellazione." },
      { q: "Gli adulti possono iniziare da zero?", a: "Sì. Gli adulti possono iniziare dalle lettere arabe con ritmo personale in lezioni private." },
    ],
    ctaTitle: "Prenota le lezioni di prova gratuite",
    ctaText: "3 lezioni gratuite da 30 minuti, senza carta di credito. La disponibilità dell'insegnante viene confermata dopo la richiesta.",
    ctaButton: "Prenota la prova gratuita →",
    englishHubLabel: "English: Online Quran Classes in Italy",
    breadcrumbHome: "Home",
  },
  {
    path: "/cours-de-coran-en-ligne",
    lang: "fr",
    ogLocale: "fr_FR",
    countrySlug: "online-quran-classes-france",
    countryName: "France",
    metaTitle: "Cours de Coran en ligne pour enfants et adultes | NoorPath",
    metaDescription:
      "Cours de Coran en ligne en France : leçons individuelles en direct, enseignante sur demande et 3 cours d'essai gratuits de 30 minutes, sans carte bancaire.",
    keywords: ["cours de coran en ligne", "cours de coran pour enfants", "apprendre le coran en ligne", "professeur de coran femme", "cours de tajwid en ligne"],
    h1: "Cours de Coran en ligne pour enfants et adultes en France",
    intro:
      "NoorPath Academy propose des cours de Coran en ligne personnalisés pour les familles en France. Les leçons ont lieu en direct, un enseignant pour un élève, à des horaires adaptés à l'heure française après l'école et le week-end.",
    quickAnswerLabel: "En bref :",
    quickAnswer:
      "Les cours de Coran en ligne permettent d'apprendre depuis chez soi en visioconférence avec un enseignant qualifié. On commence, si besoin, par les lettres arabes (Noorani Qaida) jusqu'à la lecture fluide et le tajwid. Les cours sont donnés en anglais. Vous pouvez d'abord essayer 3 cours gratuits de 30 minutes.",
    sectionTitle: "Pourquoi les familles choisissent les cours en ligne",
    points: [
      { title: "Un enseignant, un élève", text: "L'enseignant se concentre uniquement sur votre enfant et corrige la prononciation immédiatement." },
      { title: "Horaires français", text: "Les cours sont fixés en CET/CEST, en soirée ou le week-end." },
      { title: "Enseignante sur demande", text: "Des enseignantes sont disponibles pour les filles, les sœurs et les jeunes enfants." },
      { title: "Tous les niveaux", text: "Des débutants au Hifz (mémorisation) et au tajwid, de 4 ans aux adultes." },
    ],
    stepsTitle: "Comment commencer",
    steps: [
      "Remplissez le formulaire de cours d'essai en indiquant l'âge et le niveau.",
      "Vous recevez la proposition d'un enseignant adapté, à l'heure française.",
      "Essayez 3 cours gratuits de 30 minutes, sans carte bancaire.",
      "Continuez uniquement si l'enseignant et l'horaire conviennent à votre famille.",
    ],
    faqTitle: "Questions fréquentes",
    faqs: [
      { q: "Dans quelle langue sont donnés les cours ?", a: "Les cours sont en anglais et le Coran est récité en arabe. L'enseignant explique simplement, y compris aux débutants." },
      { q: "L'essai est-il gratuit ?", a: "Oui. Vous bénéficiez de 3 cours d'essai gratuits de 30 minutes, sans carte bancaire." },
      { q: "Ma fille peut-elle avoir une enseignante ?", a: "Oui, des enseignantes sont disponibles pour les filles et les jeunes enfants. La disponibilité est confirmée lors de l'attribution." },
      { q: "Et si je ne suis pas satisfait ?", a: "Une politique de remboursement intégral sous 7 jours s'applique. Consultez les conditions sur la page Politique de remboursement et d'annulation." },
      { q: "Les adultes peuvent-ils débuter de zéro ?", a: "Oui. Les adultes peuvent commencer par les lettres arabes à leur rythme, en cours particuliers." },
    ],
    ctaTitle: "Réservez vos cours d'essai gratuits",
    ctaText: "3 cours gratuits de 30 minutes, sans carte bancaire. La disponibilité de l'enseignant est confirmée après votre demande.",
    ctaButton: "Réserver l'essai gratuit →",
    englishHubLabel: "English: Online Quran Classes in France",
    breadcrumbHome: "Accueil",
  },
];

export function getNativePage(path: string): NativeLanguagePage {
  const page = NATIVE_LANGUAGE_PAGES.find((p) => p.path === path);
  if (!page) throw new Error(`Unknown native-language page: ${path}`);
  return page;
}
