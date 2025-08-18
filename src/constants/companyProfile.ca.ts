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

// Centralised UK profile used across the app for localisation & compliance.
export const COMPANY_PROFILE_CA: CompanyProfile = {
  address: "30 St Mary Axe, London EC3A 8EP",
  email: "contact@recovery-office.com",
  businessNumber: "FRN: 100000",
  registryId: "Companies House: 00000000",
  registeredOffice: "London, United Kingdom",
  regulatorPrimary: "FCA",
  regulatorPrimaryUrl: "https://www.fca.org.uk",
  regulatorList: [
    "Financial Conduct Authority (FCA)",
    "Information Commissioner's Office (ICO)",
    "National Crime Agency (NCA)",
    "Financial Ombudsman Service (FOS)",
    "Action Fraud (City of London Police)"
  ],
  complianceFramework: [
    "UK GDPR (Data Protection Act 2018)",
    "FCA Handbook (aligned processes)",
    "Money Laundering Regulations 2017 (as amended)",
    "Proceeds of Crime Act 2002 (POCA)",
    "NCSC Cyber Essentials (target)"
  ]
};