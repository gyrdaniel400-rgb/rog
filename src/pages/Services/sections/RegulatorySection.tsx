import React from 'react';
import { useTranslation } from 'react-i18next';
import { ScrollReveal } from '../../../animation';
import PremiumRegulatory from '../../../components/sections/premium/PremiumRegulatory';

const ServicesRegulatorySection: React.FC = () => {
  const { t } = useTranslation();

  const SERVICES_REGULATORY_CREDENTIALS = [
    {
      id: 1,
      name: "FCA Authorised",
      description: "Authorised and regulated by the Financial Conduct Authority",
      verificationNumber: "FRN: 100000",
      verificationDate: "2025",
      verifyUrl: "https://register.fca.org.uk/",
      icon: "/assets/icons/badges/ciro-badge.png"
    },
    {
      id: 2,
      name: "NCA Reporting",
      description: "Suspicious Activity Reports handled via the National Crime Agency (UK)",
      verificationNumber: "UK SARs",
      verificationDate: "2025",
      verifyUrl: "https://www.nationalcrimeagency.gov.uk/",
      icon: "/assets/icons/badges/fintrac-badge.png"
    },
    {
      id: 3,
      name: "ICO Registered",
      description: "Data Controller registered with the UK Information Commissioner's Office",
      verificationNumber: "ICO: ZB405891",
      verificationDate: "2025",
      verifyUrl: "https://ico.org.uk/",
      icon: "/assets/icons/badges/fsra-badge.png"
    },
    {
      id: 4,
      name: "UK GDPR Compliant",
      description: "Full compliance with UK GDPR and Data Protection Act 2018",
      verificationNumber: "Privacy Policy Verified",
      verificationDate: "2025",
      verifyUrl: "https://www.gov.uk/data-protection",
      icon: "https://images2.imgbox.com/07/b8/FqD1iMOl_o.png"
    }
  ];

  return (
    <ScrollReveal>
      <PremiumRegulatory 
        title={t('credentials.title')}
        description={t('credentials.subtitle')}
        credentials={SERVICES_REGULATORY_CREDENTIALS}
      />
    </ScrollReveal>
  );
};

export default ServicesRegulatorySection; 