export type TechnologyLocale = 'de' | 'en';

type LocalizedText = Record<TechnologyLocale, string>;

export interface TechnologyItem {
  id: string;
  name: string;
  icon?: string;
  description: LocalizedText;
}

export interface TechnologyLayer {
  id: string;
  label: LocalizedText;
  purpose: LocalizedText;
  technologies: readonly TechnologyItem[];
}

export const technologyLayers: readonly TechnologyLayer[] = [
  {
    id: 'application',
    label: { de: 'Application', en: 'Application' },
    purpose: { de: 'Produkte und Benutzeroberflächen', en: 'Products and user interfaces' },
    technologies: [
      {
        id: 'typescript',
        name: 'TypeScript',
        icon: 'typescript',
        description: {
          de: 'Typsichere Grundlage für robuste Webanwendungen, Schnittstellen und Automatisierungen.',
          en: 'A type-safe foundation for robust web applications, interfaces, and automation.',
        },
      },
      {
        id: 'java',
        name: 'Java',
        icon: 'openjdk',
        description: {
          de: 'Für langlebige Backend-Systeme, Integrationsdienste und geschäftskritische Anwendungen.',
          en: 'For durable backend systems, integration services, and business-critical applications.',
        },
      },
      {
        id: 'astro',
        name: 'Astro',
        icon: 'astro',
        description: {
          de: 'Performante, inhaltsorientierte Websites mit minimalem clientseitigem JavaScript.',
          en: 'High-performance, content-focused websites with minimal client-side JavaScript.',
        },
      },
      {
        id: 'react',
        name: 'React',
        icon: 'react',
        description: {
          de: 'Komponentenbasierte Benutzeroberflächen für interaktive und datenreiche Anwendungen.',
          en: 'Component-based interfaces for interactive, data-rich applications.',
        },
      },
    ],
  },
  {
    id: 'integration',
    label: { de: 'Integration', en: 'Integration' },
    purpose: { de: 'Dienste, Verträge und Schnittstellen', en: 'Services, contracts, and interfaces' },
    technologies: [
      {
        id: 'nodejs',
        name: 'Node.js',
        icon: 'nodedotjs',
        description: {
          de: 'Schlanke Dienste, Adapter und ereignisgesteuerte Integrationen im TypeScript-Ökosystem.',
          en: 'Lean services, adapters, and event-driven integrations in the TypeScript ecosystem.',
        },
      },
      {
        id: 'openapi',
        name: 'OpenAPI',
        icon: 'openapiinitiative',
        description: {
          de: 'Nachvollziehbare API-Verträge für Dokumentation, Validierung und Client-Generierung.',
          en: 'Explicit API contracts for documentation, validation, and client generation.',
        },
      },
      {
        id: 'rest',
        name: 'REST APIs',
        description: {
          de: 'Stabile HTTP-Schnittstellen zur Kopplung von Anwendungen und Geschäftssystemen.',
          en: 'Stable HTTP interfaces for connecting applications and business systems.',
        },
      },
      {
        id: 'json',
        name: 'JSON',
        icon: 'json',
        description: {
          de: 'Interoperables Datenformat für APIs, Konfiguration und systemübergreifenden Austausch.',
          en: 'An interoperable data format for APIs, configuration, and cross-system exchange.',
        },
      },
    ],
  },
  {
    id: 'data',
    label: { de: 'Data', en: 'Data' },
    purpose: { de: 'Persistenz und Dokumentenflüsse', en: 'Persistence and document flows' },
    technologies: [
      {
        id: 'postgresql',
        name: 'PostgreSQL',
        icon: 'postgresql',
        description: {
          de: 'Verlässliche relationale Datenhaltung für transaktionale und komplexe Fachmodelle.',
          en: 'Reliable relational storage for transactional and complex domain models.',
        },
      },
      {
        id: 'sql',
        name: 'SQL',
        description: {
          de: 'Explizite Datenmodelle, Abfragen und Migrationen mit langfristig wartbaren Strukturen.',
          en: 'Explicit data models, queries, and migrations with maintainable structures.',
        },
      },
      {
        id: 'documents',
        name: 'Document Processing',
        description: {
          de: 'Automatisierte Erfassung, Klassifizierung und Weitergabe geschäftlicher Dokumente.',
          en: 'Automated capture, classification, and routing of business documents.',
        },
      },
      {
        id: 'einvoice',
        name: 'E-Invoice',
        description: {
          de: 'Strukturierte Rechnungsdaten für XRechnung, ZUGFeRD und digitale Folgeprozesse.',
          en: 'Structured invoice data for XRechnung, ZUGFeRD, and digital downstream processes.',
        },
      },
    ],
  },
  {
    id: 'infrastructure',
    label: { de: 'Infrastructure', en: 'Infrastructure' },
    purpose: { de: 'Bereitstellung und zuverlässiger Betrieb', en: 'Delivery and reliable operations' },
    technologies: [
      {
        id: 'docker',
        name: 'Docker',
        icon: 'docker',
        description: {
          de: 'Reproduzierbare Laufzeitumgebungen für Deployment, Isolation und Self-Hosting.',
          en: 'Reproducible runtime environments for deployment, isolation, and self-hosting.',
        },
      },
      {
        id: 'linux',
        name: 'Linux',
        icon: 'linux',
        description: {
          de: 'Solide Plattform für Server, Netzwerke, Automatisierung und technischen Betrieb.',
          en: 'A solid platform for servers, networking, automation, and technical operations.',
        },
      },
      {
        id: 'git',
        name: 'Git',
        icon: 'git',
        description: {
          de: 'Nachvollziehbare Versionsstände und kontrollierte Änderungen über den gesamten Lebenszyklus.',
          en: 'Traceable versions and controlled changes throughout the entire lifecycle.',
        },
      },
      {
        id: 'nginx',
        name: 'NGINX',
        icon: 'nginx',
        description: {
          de: 'Reverse Proxy, TLS-Terminierung und effiziente Auslieferung von Anwendungen.',
          en: 'Reverse proxying, TLS termination, and efficient application delivery.',
        },
      },
    ],
  },
] as const;

export const specializedProtocols = [
  {
    id: 'zvt',
    name: 'ZVT',
    description: {
      de: 'Kassenprotokoll für die Steuerung von Zahlungsterminals und transaktionale Statusmeldungen.',
      en: 'POS protocol for controlling payment terminals and receiving transactional status updates.',
    },
  },
  {
    id: 'fints',
    name: 'FinTS',
    description: {
      de: 'Standardisierte Kommunikation mit Banken für Konten, Umsätze und Zahlungsaufträge.',
      en: 'Standardized bank communication for accounts, transactions, and payment orders.',
    },
  },
  {
    id: 'tcpip',
    name: 'TCP/IP',
    description: {
      de: 'Zuverlässige Netzwerkkommunikation mit Geräten, Diensten und lokalen Systemen.',
      en: 'Reliable network communication with devices, services, and local systems.',
    },
  },
  {
    id: 'serial',
    name: 'Serial',
    description: {
      de: 'Direkte Geräteintegration über serielle Schnittstellen und definierte Nachrichtenformate.',
      en: 'Direct device integration through serial interfaces and defined message formats.',
    },
  },
  {
    id: 'webrtc',
    name: 'WebRTC',
    description: {
      de: 'Echtzeitübertragung von Sprache, Video und Daten zwischen Browsern und Endgeräten.',
      en: 'Real-time transport of voice, video, and data between browsers and endpoints.',
    },
  },
  {
    id: 'oidc',
    name: 'OIDC',
    description: {
      de: 'Standardisierte Anmeldung und Identitätsweitergabe auf Basis von OAuth 2.0.',
      en: 'Standardized sign-in and identity federation based on OAuth 2.0.',
    },
  },
] as const;
