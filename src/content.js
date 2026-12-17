export const contact = {
  name: 'Hanna Siamashka',
  firstName: 'Hanna',
  lastName: 'Siamashka',
  phone: '+39 351 97 36 246',
  phoneHref: 'tel:+393519736246',
  email: 'hanna.siamashka@outlook.it',
  linkedin: 'https://www.linkedin.com/in/anyasemaha',
  linkedinLabel: 'linkedin.com/in/anyasemaha',
  org: 'MR Global Academy',
  title: 'Executive Assistant to the CEO & Senior Operations Manager, Academic Department',
  city: 'Rome',
  country: 'Italy',
}

// Visual data for each chapter of the journey. Stamp text is the same in every language.
// Design system: kami (single ink-blue accent), so stamps vary by ink pressure, not by colour.
export const journeyStamps = [
  { shape: 'circle', ink: 0.92, rot: -9, top: 'CHOREOGRAPHY SCHOOL', bottom: 'BREST · BELARUS', big: 'AGE 8', small: 'EIGHT YEARS' },
  { shape: 'rect', ink: 0.8, rot: 5, top: 'PUSHKIN UNIVERSITY', big: '2017–21', bottom: 'BREST · BY' },
  { shape: 'oval', ink: 0.7, rot: -4, top: 'MOBILITY', big: '2019', bottom: 'BIAŁA PODLASKA · PL' },
  { shape: 'circle', ink: 0.85, rot: 8, top: 'COLLEGE OF BUSINESS & LAW', bottom: 'COORDINATOR', big: '21–23', small: 'TWO YEARS' },
  { shape: 'rect', ink: 0.95, rot: -7, top: 'ARRIVAL', big: 'ROMA', bottom: '2023 · ITALIA' },
  { shape: 'oval', ink: 0.75, rot: 6, top: 'TRUCK1.EU', big: '23–24', bottom: 'COMMUNICATIONS' },
  { shape: 'circle', ink: 0.9, rot: -6, top: 'MR GLOBAL ACADEMY', bottom: 'ROMA · ITALIA', big: '2024', small: 'IN SERVICE' },
  { shape: 'rect', ink: 1, rot: 4, top: 'SAPIENZA · ROMA', big: '2026', bottom: 'THESIS DEFENDED' },
]

export const languages = [
  { hello: 'Прывітанне', shape: 'oval', strength: 1, rot: -8 },
  { hello: 'Привет', shape: 'rect', strength: 1, rot: 6 },
  { hello: 'Привіт', shape: 'oval', strength: 0.82, rot: -3 },
  { hello: 'Hello', shape: 'rect', strength: 0.82, rot: 9 },
  { hello: 'Ciao', shape: 'oval', strength: 0.58, rot: -5 },
  { hello: 'Cześć', shape: 'rect', strength: 0.36, rot: 4 },
]

// Passport-style bilingual field labels, identical in both UI languages.
export const fieldLabels = {
  type: 'Type / Tipo',
  code: 'Code / Codice',
  number: 'No. / N.',
  surname: 'Surname / Cognome',
  given: 'Given names / Nome',
  nationality: 'Nationality / Cittadinanza',
  residence: 'Residence / Residenza',
  occupation: 'Occupation / Professione',
  languages: 'Languages / Lingue',
  authority: 'Authority / Autorità',
}

export const copy = {
  en: {
    langName: 'English',
    skip: 'Skip to content',
    openCover: 'Open the passport',
    closeCover: 'Close the passport',
    openHint: 'Tap the cover to open',
    noticeTitle: 'Notice',
    notice:
      'The holder has crossed borders, languages and careers, and has learned that some doors have to be built before they can be opened.',
    authority: 'Effort, since age eight',
    languagesTitle: 'Six ways to say hello',
    observationsTitle: 'How I work',
    page: 'Page',
    coverKicker: 'Passport of a life in motion',
    coverRole: 'Executive support & international education',
    lede:
      'I help international students find their way into Italian universities, and I keep a CEO’s week running on time. My story is fast-paced, a bit chaotic, but real.',
    actions: { email: 'Email Hanna', call: 'Call', linkedin: 'LinkedIn', save: 'Save contact' },
    data: {
      nationality: 'Belarusian',
      residence: 'Rome, Italy',
      occupation: 'Executive Assistant to the CEO & Senior Operations Manager, Academic Department',
      languages: 'Six, three of them in one meeting',
    },
    journeyTitle: 'Every chapter left a stamp',
    journeyIntro:
      'From a choreography class in Brest to admissions offices in Rome. Scroll through the pages in the order they were stamped.',
    pageVisas: 'Visas / Visti',
    journey: [
      {
        title: 'Choreography school',
        meta: 'Brest, Belarus. From age eight',
        body:
          'I auditioned at eight and was placed in an older class, so I had to work twice as hard to earn my spot. Eight years of morning dance lessons, school until 8 pm, homework late at night and weekends on stage. That rhythm taught me early that effort creates opportunity.',
      },
      {
        title: 'Bachelor of Social Science, Languages & Cultures',
        meta: 'Brest State A.S. Pushkin University. 2017 to 2021',
        body:
          'I studied while working every job I could learn from: housekeeper, hostel receptionist, dance teacher, show ballet dancer, school teacher. Each one taught me to communicate, take responsibility and manage time when it seemed impossible.',
      },
      {
        title: 'Philology, mobility programme',
        meta: 'John Paul II University, Biała Podlaska, Poland. 2019',
        body:
          'A semester of philology across the border: a first taste of studying in another country, and of how much paperwork stands between a student and a classroom.',
      },
      {
        title: 'Student coordinator & teaching supervisor',
        meta: 'College of Business and Law. 2021 to 2023',
        body:
          'I planned syllabi and study plans around modern teaching methods and each student’s needs, tracked progress through data, feedback and reviews, and was there when students needed guidance and encouragement.',
      },
      {
        title: 'Rome, without a map',
        meta: 'Italy. 2023',
        body:
          'I moved to Italy without knowing the language or the culture: a spontaneous choice, backed by hard work and the wish to study again. I enrolled at Sapienza and learned Italian as a babysitter with a local family.',
      },
      {
        title: 'Communication department specialist',
        meta: 'Truck1.eu, international machinery marketplace. 2023 to 2024',
        body:
          'Client communication and messaging strategies to reach sales targets, listings optimised for marketplace algorithms, and reports on market trends and key metrics for senior management.',
      },
      {
        title: 'Executive Assistant to the CEO & Senior Operations Manager, Academic Department',
        meta: 'MR Global Academy, Rome. Since March 2024',
        body:
          'I guide international students through admission to Italian universities, especially the complex and urgent cases. I run the CEO’s correspondence and weekly planning, report on enrolment and department performance, keep processes compliant and lead an administrative assistant. Often switching between three languages in the same meeting.',
      },
      {
        title: 'Master’s in Development & International Cooperation',
        meta: 'Sapienza University of Rome. 2023 to 2026',
        body:
          'I defended my thesis on student migration to the EU. A personal topic: some students can simply walk through an open door, others have to build the door before they can open it.',
      },
    ],
    pageLanguages: 'Languages / Lingue',
    languagesNote: 'The stronger the ink, the stronger the language.',
    languageList: [
      { name: 'Belarusian', level: 'Native' },
      { name: 'Russian', level: 'Native' },
      { name: 'Ukrainian', level: 'Fluent' },
      { name: 'English', level: 'Fluent' },
      { name: 'Italian', level: 'Intermediate' },
      { name: 'Polish', level: 'Basic' },
    ],
    pageObservations: 'Observations / Osservazioni',
    credo: 'Small, thoughtful actions create the biggest impact.',
    observations: [
      'The holder takes initiative and aims for the best result in fast-paced environments.',
      'Brings creative problem-solving and strong organisation to international education, student coordination, executive support and communication.',
    ],
    skillsTitle: 'Endorsed for',
    skills: [
      'Communication',
      'Executive support',
      'Strategic planning',
      'Conflict resolution',
      'Analytics',
      'Multitasking',
      'Critical thinking',
      'Regulatory compliance',
      'CRM management',
      'Board reporting',
      'Teamwork',
      'Creativity',
      'Public relations',
    ],
    backTitle: 'Let’s open the next door.',
    backBody:
      'Open to conversations about international education, student mobility and executive operations. Write, call or connect, and I’ll get back to you.',
    qr: 'Scan to keep this card',
    footer: 'Rome, Italy',
  },

  it: {
    langName: 'Italiano',
    skip: 'Vai al contenuto',
    openCover: 'Apri il passaporto',
    closeCover: 'Chiudi il passaporto',
    openHint: 'Tocca la copertina per aprire',
    noticeTitle: 'Avviso',
    notice:
      'La titolare ha attraversato confini, lingue e carriere, e ha imparato che alcune porte vanno costruite prima di poterle aprire.',
    authority: 'L’impegno, dagli otto anni',
    languagesTitle: 'Sei modi per dire ciao',
    observationsTitle: 'Come lavoro',
    page: 'Pagina',
    coverKicker: 'Passaporto di una vita in movimento',
    coverRole: 'Executive support & formazione internazionale',
    lede:
      'Aiuto studenti internazionali a entrare nelle università italiane e tengo in ordine la settimana di un CEO. La mia storia è veloce, un po’ caotica, ma vera.',
    actions: { email: 'Scrivi a Hanna', call: 'Chiama', linkedin: 'LinkedIn', save: 'Salva contatto' },
    data: {
      nationality: 'Bielorussa',
      residence: 'Roma, Italia',
      occupation: 'Executive Assistant del CEO & Senior Operations Manager, Dipartimento Accademico',
      languages: 'Sei, tre nella stessa riunione',
    },
    journeyTitle: 'Ogni capitolo ha lasciato un timbro',
    journeyIntro:
      'Da una classe di coreografia a Brest agli uffici ammissioni di Roma. Sfoglia le pagine nell’ordine in cui sono state timbrate.',
    pageVisas: 'Visas / Visti',
    journey: [
      {
        title: 'Scuola di coreografia',
        meta: 'Brest, Bielorussia. Dagli otto anni',
        body:
          'A otto anni ho fatto l’audizione e mi hanno inserita in una classe di ragazze più grandi: per meritarmi il posto dovevo impegnarmi il doppio. Otto anni di lezioni di danza al mattino, scuola fino alle 20, compiti a tarda sera e weekend sul palco. Quel ritmo mi ha insegnato presto che l’impegno crea opportunità.',
      },
      {
        title: 'Laurea in Scienze Sociali, Lingue e Culture',
        meta: 'Università Statale A.S. Pushkin di Brest. 2017–2021',
        body:
          'Ho studiato lavorando in ogni posto da cui potevo imparare: governante, receptionist in ostello, insegnante di danza, ballerina di show, insegnante a scuola. Ognuno mi ha insegnato a comunicare, prendermi responsabilità e gestire il tempo quando sembrava impossibile.',
      },
      {
        title: 'Filologia, programma di mobilità',
        meta: 'Università Giovanni Paolo II, Biała Podlaska, Polonia. 2019',
        body:
          'Un periodo di filologia oltre confine: il primo assaggio di cosa significa studiare in un altro paese, e di quanta burocrazia separa uno studente da un’aula.',
      },
      {
        title: 'Student coordinator & teaching supervisor',
        meta: 'College of Business and Law. 2021–2023',
        body:
          'Ho pianificato programmi e piani di studio con metodi didattici moderni e attenti a ogni studente, ho monitorato i progressi con dati, feedback e revisioni, e sono stata un punto di riferimento per guida e incoraggiamento.',
      },
      {
        title: 'Roma, senza mappa',
        meta: 'Italia. 2023',
        body:
          'Mi sono trasferita in Italia senza conoscere la lingua né la cultura: una scelta spontanea, sostenuta dal lavoro e dalla voglia di tornare a studiare. Mi sono iscritta alla Sapienza e ho imparato l’italiano facendo la babysitter per una famiglia romana.',
      },
      {
        title: 'Communication department specialist',
        meta: 'Truck1.eu, marketplace internazionale di macchinari. 2023–2024',
        body:
          'Comunicazione con i clienti e strategie di messaggio per raggiungere gli obiettivi di vendita, annunci ottimizzati per gli algoritmi del marketplace e report su trend e KPI per il senior management.',
      },
      {
        title: 'Executive Assistant del CEO & Senior Operations Manager, Dipartimento Accademico',
        meta: 'MR Global Academy, Roma. Da marzo 2024',
        body:
          'Accompagno studenti internazionali nell’ammissione alle università italiane, soprattutto nei casi complessi e urgenti. Gestisco corrispondenza e pianificazione settimanale del CEO, preparo report su iscrizioni e performance del dipartimento, curo la conformità dei processi e coordino un’assistente amministrativa. Spesso passando tra tre lingue nella stessa riunione.',
      },
      {
        title: 'Laurea magistrale in Scienze dello Sviluppo e della Cooperazione Internazionale',
        meta: 'Sapienza Università di Roma. 2023–2026',
        body:
          'Ho discusso una tesi sulla migrazione studentesca verso l’UE. Un tema personale: alcuni studenti possono semplicemente attraversare una porta aperta, altri devono prima costruirla per poterla aprire.',
      },
    ],
    pageLanguages: 'Languages / Lingue',
    languagesNote: 'Più l’inchiostro è intenso, più la lingua è forte.',
    languageList: [
      { name: 'Bielorusso', level: 'Madrelingua' },
      { name: 'Russo', level: 'Madrelingua' },
      { name: 'Ucraino', level: 'Fluente' },
      { name: 'Inglese', level: 'Fluente' },
      { name: 'Italiano', level: 'Intermedio' },
      { name: 'Polacco', level: 'Base' },
    ],
    pageObservations: 'Observations / Osservazioni',
    credo: 'Le piccole azioni, fatte con cura, creano l’impatto più grande.',
    observations: [
      'La titolare prende l’iniziativa e punta al miglior risultato anche in ambienti dal ritmo serrato.',
      'Porta problem solving creativo e grande organizzazione nella formazione internazionale, nel coordinamento degli studenti, nell’executive support e nella comunicazione.',
    ],
    skillsTitle: 'Competenze',
    skills: [
      'Comunicazione',
      'Executive support',
      'Pianificazione strategica',
      'Gestione dei conflitti',
      'Analisi dati',
      'Multitasking',
      'Pensiero critico',
      'Conformità normativa',
      'Gestione CRM',
      'Reporting al board',
      'Lavoro di squadra',
      'Creatività',
      'Relazioni pubbliche',
    ],
    backTitle: 'Apriamo la prossima porta.',
    backBody:
      'Sono aperta a conversazioni su formazione internazionale, mobilità studentesca ed executive operations. Scrivimi, chiamami o aggiungimi su LinkedIn: ti rispondo.',
    qr: 'Inquadra per salvare questo biglietto',
    footer: 'Roma, Italia',
  },
}
