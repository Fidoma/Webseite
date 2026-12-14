export type Locale = 'de' | 'en';
export type PageKind =
  'home' | 'services' | 'service' | 'projects' | 'technologies' | 'about' | 'contact' | 'imprint' | 'privacy';

type Localized = { de: string; en: string };

export interface Service {
  id: string;
  slug: { de: string; en: string };
  title: Localized;
  short: Localized;
  intro: Localized;
  capabilities: { de: string[]; en: string[] };
  outcome: Localized;
}

export const services: Service[] = [
  {
    id: 'software',
    slug: { de: 'software-engineering', en: 'software-engineering' },
    title: { de: 'Software Engineering', en: 'Software Engineering' },
    short: {
      de: 'Individuelle Software, Webanwendungen und robuste APIs.',
      en: 'Custom software, web applications, and robust APIs.',
    },
    intro: {
      de: 'Software, die zu Prozessen und Systemlandschaft passt – sauber strukturiert, wartbar und für den produktiven Betrieb entwickelt.',
      en: 'Software shaped around your processes and system landscape—well-structured, maintainable, and built for production.',
    },
    capabilities: {
      de: [
        'Webanwendungen und Portale',
        'REST- und Integrations-APIs',
        'Geschäftslogik und Workflows',
        'Modernisierung bestehender Systeme',
      ],
      en: [
        'Web applications and portals',
        'REST and integration APIs',
        'Business logic and workflows',
        'Modernization of existing systems',
      ],
    },
    outcome: {
      de: 'Von der Anforderungsanalyse bis zur stabilen, dokumentierten Anwendung.',
      en: 'From requirements analysis to a stable, documented application.',
    },
  },
  {
    id: 'administration',
    slug: { de: 'it-administration', en: 'it-administration' },
    title: { de: 'IT Administration', en: 'IT Administration' },
    short: {
      de: 'Server, Netzwerke und IT-Infrastruktur zuverlässig betreiben.',
      en: 'Reliable operation of servers, networks, and IT infrastructure.',
    },
    intro: {
      de: 'Pragmatische Administration für sichere, nachvollziehbare und belastbare IT-Umgebungen – lokal, remote oder hybrid.',
      en: 'Pragmatic administration for secure, transparent, and resilient IT environments—on-site, remote, or hybrid.',
    },
    capabilities: {
      de: ['Linux- und Windows-Server', 'Netzwerke, VPN und DNS', 'Monitoring und Backup', 'Betriebsdokumentation'],
      en: ['Linux and Windows servers', 'Networks, VPN, and DNS', 'Monitoring and backup', 'Operations documentation'],
    },
    outcome: {
      de: 'Eine Infrastruktur, die nicht nur funktioniert, sondern verlässlich betreibbar bleibt.',
      en: 'Infrastructure that works and remains reliably operable.',
    },
  },
  {
    id: 'design',
    slug: { de: 'system-design', en: 'system-design' },
    title: { de: 'System Design', en: 'System Design' },
    short: {
      de: 'Softwarearchitektur, Datenmodelle und technische Konzeption.',
      en: 'Software architecture, data models, and technical planning.',
    },
    intro: {
      de: 'Technische Entscheidungen werden sichtbar gemacht, abgewogen und so dokumentiert, dass Systeme langfristig weiterentwickelt werden können.',
      en: 'Technical decisions are made visible, evaluated, and documented so systems can evolve over the long term.',
    },
    capabilities: {
      de: [
        'Architektur und Schnittstellen',
        'Datenbank- und Domänendesign',
        'Machbarkeitsanalysen',
        'Technische Dokumentation',
      ],
      en: [
        'Architecture and interfaces',
        'Database and domain design',
        'Feasibility analysis',
        'Technical documentation',
      ],
    },
    outcome: {
      de: 'Ein belastbarer Bauplan für Umsetzung, Betrieb und spätere Erweiterungen.',
      en: 'A robust blueprint for implementation, operations, and future extensions.',
    },
  },
  {
    id: 'payment',
    slug: { de: 'payment-pos', en: 'payment-pos' },
    title: { de: 'Payment & POS', en: 'Payment & POS' },
    short: {
      de: 'ZVT-Protokoll, Zahlungsterminals und Kassensysteme.',
      en: 'ZVT protocol, payment terminals, and POS systems.',
    },
    intro: {
      de: 'Zahlungsprozesse benötigen präzise Schnittstellen und klare Fehlerbehandlung. Fidoma Systems verbindet Kasse, Terminal und Backend.',
      en: 'Payment flows require precise interfaces and clear error handling. Fidoma Systems connects POS, terminal, and backend.',
    },
    capabilities: {
      de: [
        'ZVT-Kommunikation',
        'Terminal- und Kassenanbindung',
        'Transaktionsabläufe',
        'Fehleranalyse und Protokollierung',
      ],
      en: ['ZVT communication', 'Terminal and POS integration', 'Transaction flows', 'Diagnostics and logging'],
    },
    outcome: {
      de: 'Nachvollziehbare Zahlungsabläufe mit stabiler technischer Integration.',
      en: 'Traceable payment flows with stable technical integration.',
    },
  },
  {
    id: 'ai',
    slug: { de: 'ai-automation', en: 'ai-automation' },
    title: { de: 'AI & Automation', en: 'AI & Automation' },
    short: {
      de: 'KI-Agenten, Sprachassistenten und Prozessautomatisierung.',
      en: 'AI agents, voice assistants, and process automation.',
    },
    intro: {
      de: 'KI wird dort eingesetzt, wo sie Prozesse messbar vereinfacht – integriert in bestehende Daten, Werkzeuge und Verantwortlichkeiten.',
      en: 'AI is applied where it measurably simplifies processes—integrated with existing data, tools, and responsibilities.',
    },
    capabilities: {
      de: [
        'KI- und Sprachagenten',
        'Dokumentenverarbeitung',
        'Workflow-Automatisierung',
        'Werkzeug- und API-Integration',
      ],
      en: ['AI and voice agents', 'Document processing', 'Workflow automation', 'Tool and API integration'],
    },
    outcome: {
      de: 'Automatisierung mit klaren Grenzen, kontrollierbaren Abläufen und praktischem Nutzen.',
      en: 'Automation with clear boundaries, controllable workflows, and practical value.',
    },
  },
  {
    id: 'devops',
    slug: { de: 'cloud-devops', en: 'cloud-devops' },
    title: { de: 'Cloud & DevOps', en: 'Cloud & DevOps' },
    short: {
      de: 'Docker, Self-Hosting und reproduzierbare CI/CD-Prozesse.',
      en: 'Docker, self-hosting, and reproducible CI/CD processes.',
    },
    intro: {
      de: 'Automatisierte Auslieferung und nachvollziehbare Umgebungen reduzieren Betriebsrisiken und schaffen kurze, sichere Release-Zyklen.',
      en: 'Automated delivery and reproducible environments reduce operational risk and enable short, safe release cycles.',
    },
    capabilities: {
      de: [
        'Docker und Container-Stacks',
        'CI/CD-Pipelines',
        'Reverse Proxies und TLS',
        'Self-Hosting und Observability',
      ],
      en: [
        'Docker and container stacks',
        'CI/CD pipelines',
        'Reverse proxies and TLS',
        'Self-hosting and observability',
      ],
    },
    outcome: {
      de: 'Ein reproduzierbarer Weg vom Commit bis zum produktiven System.',
      en: 'A reproducible path from commit to production.',
    },
  },
  {
    id: 'hardware',
    slug: { de: 'hardware-device-integration', en: 'hardware-device-integration' },
    title: { de: 'Hardware & Device Integration', en: 'Hardware & Device Integration' },
    short: {
      de: 'TCP/IP, serielle Schnittstellen und Peripheriegeräte.',
      en: 'TCP/IP, serial interfaces, and peripheral devices.',
    },
    intro: {
      de: 'Wenn Software mit realen Geräten kommuniziert, zählen Protokollkenntnis, robuste Zustände und belastbare Diagnosemöglichkeiten.',
      en: 'When software communicates with physical devices, protocol knowledge, robust state handling, and diagnostics matter.',
    },
    capabilities: {
      de: ['TCP/IP-Kommunikation', 'Serielle Protokolle', 'Peripherie-Integration', 'Simulatoren und Diagnosetools'],
      en: ['TCP/IP communication', 'Serial protocols', 'Peripheral integration', 'Simulators and diagnostic tools'],
    },
    outcome: {
      de: 'Stabile Verbindungen zwischen Anwendung, Gerät und Betriebsprozess.',
      en: 'Stable connections between application, device, and operational process.',
    },
  },
  {
    id: 'business',
    slug: { de: 'business-integration', en: 'business-integration' },
    title: { de: 'Business Integration', en: 'Business Integration' },
    short: {
      de: 'ERP, PMS, FinTS, E-Rechnungen und Dokumentenmanagement.',
      en: 'ERP, PMS, FinTS, e-invoicing, and document management.',
    },
    intro: {
      de: 'Geschäftssysteme entfalten ihren Wert, wenn Daten medienbruchfrei und kontrolliert zwischen Fachprozessen fließen.',
      en: 'Business systems create value when data flows between processes without manual breaks and under clear control.',
    },
    capabilities: {
      de: [
        'ERP- und PMS-Anbindungen',
        'FinTS und Bankdaten',
        'E-Rechnung und Dokumente',
        'Import, Export und Synchronisation',
      ],
      en: [
        'ERP and PMS integrations',
        'FinTS and banking data',
        'E-invoicing and documents',
        'Import, export, and synchronization',
      ],
    },
    outcome: {
      de: 'Durchgängige Prozesse statt isolierter Dateninseln.',
      en: 'End-to-end processes instead of isolated data silos.',
    },
  },
];

export const projectOverview = {
  title: {
    de: 'Systeme, die Prozesse zuverlässig verbinden.',
    en: 'Systems that connect processes reliably.',
  },
  description: {
    de: 'Fidoma Systems entwickelt technische Lösungen über einzelne Anwendungen hinaus. Software, Daten, Infrastruktur und externe Systeme werden zu belastbaren, wartbaren Abläufen verbunden.',
    en: 'Fidoma Systems engineers solutions beyond isolated applications. Software, data, infrastructure, and external systems are connected into resilient, maintainable workflows.',
  },
  focus: [
    {
      title: { de: 'Geschäftsanwendungen', en: 'Business applications' },
      description: {
        de: 'Individuelle Anwendungen bilden Fachprozesse klar ab und schaffen eine verlässliche Grundlage für den täglichen Betrieb.',
        en: 'Custom applications map business processes clearly and provide a reliable foundation for daily operations.',
      },
    },
    {
      title: { de: 'Automation & Intelligence', en: 'Automation & intelligence' },
      description: {
        de: 'Automatisierte Workflows und KI-gestützte Funktionen reduzieren manuelle Übergaben und beschleunigen wiederkehrende Abläufe.',
        en: 'Automated workflows and AI-assisted functions reduce manual handoffs and accelerate recurring processes.',
      },
    },
    {
      title: { de: 'Integration & Betrieb', en: 'Integration & operations' },
      description: {
        de: 'Schnittstellen, Geräte, Datenquellen und Infrastruktur werden von der Architektur bis zum stabilen Betrieb gemeinsam betrachtet.',
        en: 'Interfaces, devices, data sources, and infrastructure are considered together from architecture through stable operations.',
      },
    },
  ],
  technologies: ['Applications', 'APIs', 'Automation', 'Data', 'Devices', 'Infrastructure'],
} as const;

export const technologyGroups = [
  { label: 'Application', items: ['TypeScript', 'Java', 'Astro', 'React', 'REST APIs'] },
  { label: 'Data', items: ['PostgreSQL', 'SQL', 'Document Processing', 'E-Invoice'] },
  { label: 'Infrastructure', items: ['Docker', 'Linux', 'CI/CD', 'Reverse Proxy', 'Self-Hosting'] },
  { label: 'Integration', items: ['ZVT', 'FinTS', 'TCP/IP', 'Serial', 'WebRTC', 'OIDC'] },
] as const;

export const contactDetails = {
  email: 'info@fidoma.de',
  phoneDisplay: '+49 163 9135713',
  phoneInternational: '+491639135713',
  phoneHref: 'tel:+491639135713',
} as const;

export const copy = {
  de: {
    services: 'Leistungen',
    projects: 'Projekte',
    technologies: 'Technologien',
    about: 'Über Fidoma',
    contact: 'Kontakt',
    imprint: 'Impressum',
    privacy: 'Datenschutz',
    navLabel: 'Hauptnavigation',
    menu: 'Menü öffnen',
    theme: 'Farbschema wechseln',
    language: 'English',
    contactTitle: 'Ein System im Kopf?',
    contactText:
      'Beschreiben Sie kurz Ausgangslage und Ziel. Fidoma Systems meldet sich mit einer realistischen technischen Einschätzung.',
    contactButton: 'Projekt anfragen',
    allServices: 'Alle Leistungen',
    details: 'Leistung ansehen',
    back: 'Zurück zu allen Leistungen',
    location: 'Reutlingen · Deutschland',
  },
  en: {
    services: 'Services',
    projects: 'Projects',
    technologies: 'Technologies',
    about: 'About Fidoma',
    contact: 'Contact',
    imprint: 'Legal notice',
    privacy: 'Privacy',
    navLabel: 'Main navigation',
    menu: 'Open menu',
    theme: 'Switch color theme',
    language: 'Deutsch',
    contactTitle: 'Have a system in mind?',
    contactText:
      'Share the context and desired outcome. Fidoma Systems will respond with a realistic technical assessment.',
    contactButton: 'Start a conversation',
    allServices: 'All services',
    details: 'View service',
    back: 'Back to all services',
    location: 'Reutlingen · Germany',
  },
} as const;

export const pathFor = (locale: Locale, page: Exclude<PageKind, 'service'>, service?: Service) => {
  const paths =
    locale === 'de'
      ? {
          home: '/',
          services: '/leistungen',
          projects: '/projekte',
          technologies: '/technologien',
          about: '/ueber-mich',
          contact: '/kontakt',
          imprint: '/impressum',
          privacy: '/datenschutz',
        }
      : {
          home: '/en',
          services: '/en/services',
          projects: '/en/projects',
          technologies: '/en/technologies',
          about: '/en/about',
          contact: '/en/contact',
          imprint: '/en/legal-notice',
          privacy: '/en/privacy',
        };
  return paths[page] ?? (service ? `${locale === 'de' ? '/leistungen' : '/en/services'}/${service.slug[locale]}` : '/');
};

export const servicePath = (locale: Locale, service: Service) =>
  `${pathFor(locale, 'services')}/${service.slug[locale]}`;

export interface Route {
  path: string;
  locale: Locale;
  kind: PageKind;
  service?: Service;
}

export const routes: Route[] = (['de', 'en'] as Locale[]).flatMap((locale) => [
  { path: pathFor(locale, 'home'), locale, kind: 'home' },
  { path: pathFor(locale, 'services'), locale, kind: 'services' },
  ...services.map((service) => ({ path: servicePath(locale, service), locale, kind: 'service' as const, service })),
  ...(['projects', 'technologies', 'about', 'contact', 'imprint', 'privacy'] as const).map((kind) => ({
    path: pathFor(locale, kind),
    locale,
    kind,
  })),
]);

export const alternatePath = (route: Route) => {
  const locale: Locale = route.locale === 'de' ? 'en' : 'de';
  return route.kind === 'service' && route.service
    ? servicePath(locale, route.service)
    : pathFor(locale, route.kind as Exclude<PageKind, 'service'>);
};
