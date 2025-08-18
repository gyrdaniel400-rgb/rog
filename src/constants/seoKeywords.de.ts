/**
 * German SEO Keywords Configuration
 * 
 * High-value German keywords for financial recovery industry
 * optimized for BaFin-regulated services and German search behavior
 */

export const GERMAN_FINANCIAL_KEYWORDS = {
  // Primary service keywords (high volume, high intent)
  PRIMARY: [
    'Vermögensrückgewinnung',
    'Kryptowährungsrückgewinnung', 
    'Anlagebetrug Hilfe',
    'Finanzbetrug Rückgewinnung',
    'Bitcoin Rückgewinnung',
    'Betrug Opfer Hilfe',
    'Geld zurück holen',
    'BaFin reguliert',
    'Vermögensberater Deutschland'
  ],
  
  // Long-tail keywords (lower competition, high conversion)
  LONG_TAIL: [
    'Kryptowährung verloren was tun',
    'Anlagebetrug Anwalt Deutschland',
    'Bitcoin Wallet Passwort vergessen',
    'Online Betrug Geld zurück bekommen',
    'Finanzbetrug melden BaFin',
    'Vermögensschaden Regulierung',
    'Krypto Börse gehackt Entschädigung',
    'Trading Betrug Schadenersatz',
    'Investment Scam Recovery Deutschland',
    'Finanzdienstleister BaFin Beschwerde'
  ],
  
  // Location-based keywords (local SEO)
  LOCAL: [
    'Vermögensrückgewinnung Berlin',
    'Finanzbetrug Anwalt Berlin',
    'BaFin Beschwerde Berlin',
    'Kryptowährung Beratung Deutschland',
    'Asset Recovery Deutschland',
    'Finanzberater Berlin Mitte',
    'Vermögensberatung Friedrichstraße'
  ],
  
  // Regulatory and compliance keywords
  REGULATORY: [
    'BaFin registriert',
    'Bundesanstalt Finanzdienstleistungsaufsicht',
    'DSGVO konform',
    'Finanzaufsicht Deutschland', 
    'Regulierte Vermögensberatung',
    'Lizensierte Finanzberatung',
    'Geldwäschegesetz konform',
    'Verbraucherschutz Finanzen'
  ],
  
  // Technical crypto keywords
  CRYPTO_TECHNICAL: [
    'Hardware Wallet Recovery',
    'Seed Phrase wiederherstellen',
    'Private Key verloren',
    'Krypto Exchange gehackt',
    'DeFi Protocol Hack',
    'NFT gestohlen Recovery',
    'Smart Contract Fehler',
    'Blockchain Forensik'
  ],
  
  // Emotional/problem-solving keywords
  PROBLEM_SOLVING: [
    'Betrug Opfer Unterstützung',
    'Finanzieller Schaden Hilfe',
    'Vermögen verloren Beratung', 
    'Krypto Diebstahl melden',
    'Online Scam Opfer',
    'Investment verloren Hilfe',
    'Finanzielle Notlage Beratung'
  ],
  
  // Service-specific keywords
  SERVICES: [
    'Kryptowährung Spurensuche',
    'Blockchain Analyse',
    'Betrugsuntersuchung',
    'Vermögenssicherung',
    'Schadensregulierung',
    'Rechtsdurchsetzung Finanzen',
    'Forensische Buchführung',
    'Asset Tracing Deutschland'
  ]
};

// German meta descriptions templates
export const GERMAN_META_TEMPLATES = {
  HOME: {
    title: 'Vermögensrückgewinnung Deutschland | BaFin Reguliert | Recovery Office',
    description: 'Professionelle Vermögensrückgewinnung in Deutschland. BaFin-regulierte Spezialisten für Kryptowährung, Anlagebetrug und Finanzbetrug. ✓ Kostenlose Beratung',
    keywords: 'Vermögensrückgewinnung, BaFin reguliert, Kryptowährungsrückgewinnung, Anlagebetrug, Deutschland'
  },
  
  SERVICES: {
    title: 'Finanzdienstleistungen | Asset Recovery Deutschland | BaFin Konform',
    description: 'BaFin-regulierte Finanzdienstleistungen: Kryptowährungsrückgewinnung, Anlagebetrug-Hilfe, Vermögensberatung. ✓ Professionelle Unterstützung in Deutschland',
    keywords: 'Finanzdienstleistungen, Asset Recovery, BaFin konform, Vermögensberatung, Deutschland'
  },
  
  CRYPTO_RECOVERY: {
    title: 'Kryptowährungsrückgewinnung | Bitcoin Recovery Deutschland | BaFin',
    description: 'Spezialisierte Kryptowährungsrückgewinnung in Deutschland. Bitcoin, Ethereum & Altcoin Recovery. BaFin-reguliert. ✓ Erfolgsbasierte Abrechnung',
    keywords: 'Kryptowährungsrückgewinnung, Bitcoin Recovery, Ethereum, BaFin, Deutschland'
  },
  
  INVESTMENT_FRAUD: {
    title: 'Anlagebetrug Hilfe Deutschland | Investment Fraud Recovery | BaFin',
    description: 'Professionelle Hilfe bei Anlagebetrug in Deutschland. BaFin-regulierte Vermögensrückgewinnung. ✓ Erfahrene Spezialisten ✓ Rechtlicher Beistand',
    keywords: 'Anlagebetrug, Investment Fraud, Vermögensrückgewinnung, BaFin, Deutschland'
  },
  
  CONTACT: {
    title: 'Kontakt | Recovery Office Deutschland | BaFin-regulierte Beratung Berlin',
    description: 'Kontaktieren Sie Recovery Office Deutschland für professionelle Vermögensrückgewinnung. BaFin-reguliert, Berlin-Friedrichstraße. ✓ Kostenlose Erstberatung',
    keywords: 'Kontakt Recovery Office, Berlin, BaFin reguliert, Vermögensberatung, Friedrichstraße'
  },
  
  ABOUT: {
    title: 'Über uns | Recovery Office Deutschland | BaFin-Registrierung & Expertise',
    description: 'Recovery Office Deutschland: BaFin-registrierte Vermögensrückgewinnungsexperten. Spezialisiert auf Kryptowährung & Finanzbetrug. ✓ Über 5 Jahre Erfahrung',
    keywords: 'Recovery Office Deutschland, BaFin registriert, Vermögensrückgewinnung, Expertise'
  }
};

// German structured data templates
export const GERMAN_SCHEMA_TEMPLATES = {
  ORGANIZATION: {
    "@context": "https://schema.org",
    "@type": "FinancialService",
    "name": "Recovery Office Deutschland GmbH",
    "alternateName": "Recovery Office Deutschland",
    "description": "BaFin-regulierte Vermögensrückgewinnungsberatung mit Spezialisierung auf Kryptowährungen und Finanzbetrug in Deutschland",
    "url": "https://recovery-office.de",
    "logo": "https://recovery-office.de/logo.png",
    "foundingDate": "2024",
    "slogan": "Professionelle Vermögensrückgewinnung in Deutschland",
    "areaServed": {
      "@type": "Country", 
      "name": "Deutschland"
    },
    "hasCredential": {
      "@type": "EducationalOccupationalCredential",
      "name": "BaFin Registrierung",
      "credentialCategory": "Deutsche Finanzdienstleistungsautorisierung",
      "recognizedBy": {
        "@type": "Organization",
        "name": "Bundesanstalt für Finanzdienstleistungsaufsicht",
        "url": "https://www.bafin.de/"
      }
    },
    "serviceType": [
      "Vermögensrückgewinnung",
      "Kryptowährungsrückgewinnung",
      "Anlagebetrug-Beratung",
      "Finanzbetrug-Recovery",
      "Regulatorische Compliance-Beratung"
    ]
  },
  
  LOCAL_BUSINESS: {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": "https://recovery-office.de/#business",
    "name": "Recovery Office Deutschland GmbH",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Friedrichstraße 95",
      "addressLocality": "Berlin",
      "addressRegion": "Berlin",
      "postalCode": "10117", 
      "addressCountry": "DE"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 52.5200,
      "longitude": 13.4050
    },
    "telephone": "+49-30-12345678",
    "email": "de@recovery-office.com",
    "openingHours": "Mo-Fr 09:00-18:00",
    "priceRange": "€€€"
  }
};

export default GERMAN_FINANCIAL_KEYWORDS;
