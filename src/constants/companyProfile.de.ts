export interface CompanyProfile {
  address: string;
  email: string;
  businessNumber: string;
  registryId: string;
  registeredOffice: string;
  regulatorPrimary: string;
  regulatorPrimaryUrl: string;
  regulatorList: string[];
  complianceFramework: string[];
}

// German company profile for Recovery Office Deutschland GmbH
// BaFin-regulated financial services for the German market
export const COMPANY_PROFILE_DE: CompanyProfile = {
  address: "Friedrichstraße 95, 10117 Berlin, Deutschland",
  email: "de@recovery-office.com",
  businessNumber: "BaFin-Reg.: DE-FR-2024-8847",
  registryId: "Handelsregister: HRB 999999 B",
  registeredOffice: "Berlin, Deutschland",
  regulatorPrimary: "BaFin",
  regulatorPrimaryUrl: "https://www.bafin.de",
  regulatorList: [
    "Bundesanstalt für Finanzdienstleistungsaufsicht (BaFin)",
    "Bundesdatenschutzbeauftragte (BfDI)",
    "Bundeskriminalamt (BKA)",
    "Verbraucherzentrale Bundesverband (vzbv)",
    "Bundesamt für Sicherheit in der Informationstechnik (BSI)"
  ],
  complianceFramework: [
    "DSGVO (Datenschutz-Grundverordnung)",
    "KWG (Kreditwesengesetz)",
    "GwG (Geldwäschegesetz)",
    "VAG (Versicherungsaufsichtsgesetz)",
    "IT-Sicherheitsgesetz",
    "Verbraucherstreitbeilegungsgesetz (VSBG)"
  ]
};

// German business contact details
export const GERMAN_CONTACT_INFO = {
  phone: "+49 30 12345678",
  emergencyPhone: "+49 30 87654321",
  businessHours: {
    weekdays: "Montag-Freitag: 09:00-18:00 MEZ",
    weekend: "Samstag-Sonntag: Notfalldienst verfügbar",
    timezone: "MEZ (Mitteleuropäische Zeit)"
  },
  officeHours: {
    monday: "09:00-18:00",
    tuesday: "09:00-18:00", 
    wednesday: "09:00-18:00",
    thursday: "09:00-18:00",
    friday: "09:00-18:00",
    saturday: "Nur Notfälle",
    sunday: "Nur Notfälle"
  }
};

// Export both profiles for comparison/transition period
export { COMPANY_PROFILE_CA } from './companyProfile.ca';
