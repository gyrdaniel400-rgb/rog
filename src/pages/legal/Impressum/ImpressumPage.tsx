/**
 * Impressum Page - Legally Required in Germany
 * 
 * German law (§5 TMG, §55 RStV) requires all commercial websites 
 * to provide comprehensive imprint information (Impressum).
 */

import React from 'react';
import styled from 'styled-components';
import { useTranslation } from 'react-i18next';
import DynamicSEO from '../../../components/SEO/DynamicSEO';
import { COMPANY_PROFILE_DE, GERMAN_CONTACT_INFO } from '../../../constants/companyProfile.de';
import { COMPANY_PROFILE_CA } from '../../../constants/companyProfile.ca';
import { PHI } from '../../../constants/sacred-geometry';

// Styled Components
const ImpressumContainer = styled.div`
  min-height: 100vh;
  padding: ${PHI * 16}px ${PHI * 8}px;
  background-color: ${props => props.theme.colors.background[50]};
`;

const ContentWrapper = styled.div`
  max-width: 800px;
  margin: 0 auto;
  background-color: white;
  padding: ${PHI * 24}px;
  border-radius: 8px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.06);
`;

const PageHeader = styled.header`
  text-align: center;
  margin-bottom: ${PHI * 24}px;
  padding-bottom: ${PHI * 16}px;
  border-bottom: 2px solid ${props => props.theme.colors.primary[500]};
`;

const PageTitle = styled.h1`
  font-size: 2.5rem;
  font-weight: 700;
  color: ${props => props.theme.colors.text.primary};
  margin-bottom: ${PHI * 8}px;
`;

const PageSubtitle = styled.p`
  font-size: 1.1rem;
  color: ${props => props.theme.colors.text.secondary};
  font-weight: 500;
`;

const LegalSection = styled.section`
  margin-bottom: ${PHI * 20}px;
  
  &:last-child {
    margin-bottom: 0;
  }
`;

const SectionTitle = styled.h2`
  font-size: 1.5rem;
  font-weight: 600;
  color: ${props => props.theme.colors.text.primary};
  margin-bottom: ${PHI * 10}px;
  border-left: 4px solid ${props => props.theme.colors.primary[500]};
  padding-left: ${PHI * 8}px;
`;

const ContactGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${PHI * 16}px;
  margin-top: ${PHI * 12}px;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const ContactCard = styled.div`
  padding: ${PHI * 12}px;
  background-color: ${props => props.theme.colors.background[100]};
  border-radius: 8px;
  border: 1px solid ${props => props.theme.colors.background[300]};
`;

const ContactTitle = styled.h3`
  font-size: 1.1rem;
  font-weight: 600;
  color: ${props => props.theme.colors.text.primary};
  margin-bottom: ${PHI * 6}px;
`;

const ContactInfo = styled.div`
  line-height: 1.6;
  
  p {
    margin-bottom: ${PHI * 4}px;
    color: ${props => props.theme.colors.text.secondary};
    
    &:last-child {
      margin-bottom: 0;
    }
  }
  
  strong {
    color: ${props => props.theme.colors.text.primary};
    font-weight: 600;
  }
`;

const LegalText = styled.div`
  line-height: 1.7;
  color: ${props => props.theme.colors.text.secondary};
  
  p {
    margin-bottom: ${PHI * 10}px;
    
    &:last-child {
      margin-bottom: 0;
    }
  }
  
  strong {
    color: ${props => props.theme.colors.text.primary};
    font-weight: 600;
  }
  
  a {
    color: ${props => props.theme.colors.primary[600]};
    text-decoration: none;
    font-weight: 500;
    
    &:hover {
      text-decoration: underline;
    }
  }
`;

const DisclaimerBox = styled.div`
  background-color: ${props => props.theme.colors.background[100]};
  border-left: 4px solid ${props => props.theme.colors.primary[500]};
  padding: ${PHI * 12}px;
  margin-top: ${PHI * 16}px;
  border-radius: 4px;
  
  p {
    margin-bottom: ${PHI * 8}px;
    
    &:last-child {
      margin-bottom: 0;
    }
  }
`;

const LastUpdated = styled.div`
  text-align: center;
  margin-top: ${PHI * 20}px;
  padding-top: ${PHI * 16}px;
  border-top: 1px solid ${props => props.theme.colors.background[300]};
  color: ${props => props.theme.colors.text.secondary};
  font-size: 0.9rem;
`;

export const ImpressumPage: React.FC = () => {
  const { t, i18n } = useTranslation();
  const isGerman = i18n.language === 'de';
  
  // Use German profile for German users, UK profile for English users
  const companyProfile = isGerman ? COMPANY_PROFILE_DE : COMPANY_PROFILE_CA;
  const contactInfo = isGerman ? GERMAN_CONTACT_INFO : null;

  return (
    <ImpressumContainer>
      <DynamicSEO
        page="impressum"
        customTitle={isGerman ? "Impressum | Recovery Office Deutschland" : "Legal Information | Recovery Office"}
        customDescription={isGerman 
          ? "Impressum und rechtliche Informationen der Recovery Office Deutschland GmbH - BaFin regulierte Vermögensrückgewinnungsberatung"
          : "Legal information and company details for Recovery Office - FCA regulated financial asset recovery consultancy"}
        customKeywords={isGerman
          ? "Impressum, Recovery Office Deutschland, BaFin, Vermögensrückgewinnung, Berlin"
          : "legal information, Recovery Office, FCA, financial recovery, Manchester"}
      />
      
      <ContentWrapper>
        <PageHeader>
          <PageTitle>
            {isGerman ? 'Impressum' : 'Legal Information'}
          </PageTitle>
          <PageSubtitle>
            {isGerman 
              ? 'Angaben gemäß § 5 TMG und § 55 RStV'
              : 'Company Information & Legal Details'}
          </PageSubtitle>
        </PageHeader>

        {/* Company Information */}
        <LegalSection>
          <SectionTitle>
            {isGerman ? 'Anbieter' : 'Service Provider'}
          </SectionTitle>
          <LegalText>
            <p>
              <strong>
                {isGerman ? 'Recovery Office Deutschland GmbH' : 'Recovery Office'}
              </strong>
            </p>
            <p>{companyProfile.address}</p>
            
            {isGerman && (
              <>
                <p><strong>Telefon:</strong> {contactInfo?.phone}</p>
                <p><strong>Notfall-Hotline:</strong> {contactInfo?.emergencyPhone}</p>
              </>
            )}
            
            <p><strong>E-Mail:</strong> {companyProfile.email}</p>
            <p><strong>{isGerman ? 'Geschäftszeiten' : 'Business Hours'}:</strong> {
              isGerman ? contactInfo?.businessHours.weekdays : 'Monday-Friday: 9:00 AM - 6:00 PM EST'
            }</p>
          </LegalText>
        </LegalSection>

        {/* Regulatory Information */}
        <LegalSection>
          <SectionTitle>
            {isGerman ? 'Registrierung & Aufsicht' : 'Registration & Regulation'}
          </SectionTitle>
          <LegalText>
            <p><strong>{isGerman ? 'Handelsregister' : 'Company Registration'}:</strong> {companyProfile.registryId}</p>
            <p><strong>{isGerman ? 'Sitz der Gesellschaft' : 'Registered Office'}:</strong> {companyProfile.registeredOffice}</p>
            
            {isGerman ? (
              <>
                <p><strong>Aufsichtsbehörde:</strong> {companyProfile.regulatorPrimary} (Bundesanstalt für Finanzdienstleistungsaufsicht)</p>
                <p><strong>BaFin-Registrierungsnummer:</strong> {companyProfile.businessNumber}</p>
                <p><strong>Website der Aufsichtsbehörde:</strong> <a href={companyProfile.regulatorPrimaryUrl} target="_blank" rel="noopener noreferrer">{companyProfile.regulatorPrimaryUrl}</a></p>
              </>
            ) : (
              <>
                <p><strong>Regulatory Authority:</strong> {companyProfile.regulatorPrimary} (Financial Conduct Authority)</p>
                <p><strong>Firm Reference Number:</strong> {companyProfile.businessNumber}</p>
                <p><strong>Regulatory Website:</strong> <a href={companyProfile.regulatorPrimaryUrl} target="_blank" rel="noopener noreferrer">{companyProfile.regulatorPrimaryUrl}</a></p>
              </>
            )}
          </LegalText>
        </LegalSection>

        {/* Management */}
        <LegalSection>
          <SectionTitle>
            {isGerman ? 'Vertretungsberechtigte Geschäftsführung' : 'Authorized Management'}
          </SectionTitle>
          <LegalText>
            <p><strong>{isGerman ? 'Geschäftsführer' : 'Managing Director'}:</strong> James Richardson</p>
            <p><strong>{isGerman ? 'Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV' : 'Responsible for content'}:</strong> James Richardson</p>
          </LegalText>
        </LegalSection>

        {/* Professional Liability Insurance */}
        <LegalSection>
          <SectionTitle>
            {isGerman ? 'Berufshaftpflichtversicherung' : 'Professional Liability Insurance'}
          </SectionTitle>
          <LegalText>
            <p><strong>{isGerman ? 'Versicherer' : 'Insurer'}:</strong> Lloyd's of London</p>
            <p><strong>{isGerman ? 'Versicherungssumme' : 'Coverage'}:</strong> {
              isGerman ? '€12.750.000' : '£15,000,000'
            } {isGerman ? 'pro Versicherungsfall' : 'per claim'}</p>
            <p><strong>{isGerman ? 'Räumlicher Geltungsbereich' : 'Territorial Scope'}:</strong> {
              isGerman ? 'Weltweit' : 'Worldwide'
            }</p>
          </LegalText>
        </LegalSection>

        {/* Dispute Resolution */}
        {isGerman && (
          <LegalSection>
            <SectionTitle>Streitbeilegung</SectionTitle>
            <LegalText>
              <p>
                Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit: 
                <a href="https://ec.europa.eu/consumers/odr/" target="_blank" rel="noopener noreferrer"> https://ec.europa.eu/consumers/odr/</a>
              </p>
              <p>
                Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer 
                Verbraucherschlichtungsstelle teilzunehmen.
              </p>
            </LegalText>
          </LegalSection>
        )}

        {/* Legal Disclaimer */}
        <LegalSection>
          <SectionTitle>
            {isGerman ? 'Haftungsausschluss' : 'Liability Disclaimer'}
          </SectionTitle>
          <DisclaimerBox>
            <LegalText>
              {isGerman ? (
                <>
                  <p>
                    <strong>Haftung für Inhalte:</strong> Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene 
                    Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind 
                    wir als Diensteanbieter jedoch nicht unter der Verpflichtung, übermittelte oder gespeicherte fremde 
                    Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.
                  </p>
                  <p>
                    <strong>Haftung für Links:</strong> Unser Angebot enthält Links zu externen Webseiten Dritter, auf 
                    deren Inhalte wir keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine 
                    Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder 
                    Betreiber der Seiten verantwortlich.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    <strong>Content Liability:</strong> We are responsible for our own content on these pages in 
                    accordance with general laws. However, we are not obligated to monitor transmitted or stored 
                    third-party information or investigate circumstances indicating illegal activity.
                  </p>
                  <p>
                    <strong>Liability for Links:</strong> Our website contains links to external third-party websites 
                    over whose content we have no influence. Therefore, we cannot assume any liability for this external 
                    content. The respective provider or operator of the pages is always responsible for the content of the linked pages.
                  </p>
                </>
              )}
            </LegalText>
          </DisclaimerBox>
        </LegalSection>

        <LastUpdated>
          <p>
            <strong>{isGerman ? 'Stand' : 'Last Updated'}:</strong> {
              new Date().toLocaleDateString(isGerman ? 'de-DE' : 'en-GB', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })
            }
          </p>
        </LastUpdated>
      </ContentWrapper>
    </ImpressumContainer>
  );
};
