/**
 * AGB (Allgemeine Geschäftsbedingungen) - German Terms of Service
 * 
 * German-specific terms of service compliant with German law,
 * including BGB (Bürgerliches Gesetzbuch) and consumer protection laws.
 */

import React from 'react';
import styled from 'styled-components';
import { useTranslation } from 'react-i18next';
import DynamicSEO from '../../../components/SEO/DynamicSEO';
import { COMPANY_PROFILE_DE, GERMAN_CONTACT_INFO } from '../../../constants/companyProfile.de';
// Helper function for currency formatting
const formatCurrencyByLanguage = (amount: number, language: string): string => {
  const isGerman = language === 'de';
  const formatter = new Intl.NumberFormat(isGerman ? 'de-DE' : 'en-GB', {
    style: 'currency',
    currency: isGerman ? 'EUR' : 'GBP'
  });
  return formatter.format(amount);
};
import { PHI } from '../../../constants/sacred-geometry';

// Styled Components (similar to Impressum for consistency)
const AGBContainer = styled.div`
  min-height: 100vh;
  padding: ${PHI * 16}px ${PHI * 8}px;
  background-color: ${props => props.theme.colors.background[50]};
`;

const ContentWrapper = styled.div`
  max-width: 900px;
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

const TOCContainer = styled.div`
  background-color: ${props => props.theme.colors.background[100]};
  padding: ${PHI * 16}px;
  border-radius: 8px;
  margin-bottom: ${PHI * 24}px;
  border-left: 4px solid ${props => props.theme.colors.primary[500]};
`;

const TOCTitle = styled.h2`
  font-size: 1.2rem;
  font-weight: 600;
  color: ${props => props.theme.colors.text.primary};
  margin-bottom: ${PHI * 10}px;
`;

const TOCList = styled.ol`
  list-style: decimal;
  padding-left: ${PHI * 12}px;
  
  li {
    margin-bottom: ${PHI * 4}px;
    color: ${props => props.theme.colors.text.secondary};
    line-height: 1.5;
    
    a {
      color: ${props => props.theme.colors.primary[600]};
      text-decoration: none;
      font-weight: 500;
      
      &:hover {
        text-decoration: underline;
      }
    }
  }
`;

const LegalSection = styled.section`
  margin-bottom: ${PHI * 24}px;
  scroll-margin-top: 100px; // For anchor navigation
  
  &:last-child {
    margin-bottom: 0;
  }
`;

const SectionTitle = styled.h2`
  font-size: 1.5rem;
  font-weight: 600;
  color: ${props => props.theme.colors.text.primary};
  margin-bottom: ${PHI * 12}px;
  border-left: 4px solid ${props => props.theme.colors.primary[500]};
  padding-left: ${PHI * 8}px;
`;

const SubSectionTitle = styled.h3`
  font-size: 1.2rem;
  font-weight: 600;
  color: ${props => props.theme.colors.text.primary};
  margin: ${PHI * 16}px 0 ${PHI * 8}px;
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
  
  ul, ol {
    margin: ${PHI * 8}px 0;
    padding-left: ${PHI * 16}px;
    
    li {
      margin-bottom: ${PHI * 6}px;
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

const ServiceTable = styled.div`
  overflow-x: auto;
  margin: ${PHI * 12}px 0;
  
  table {
    width: 100%;
    border-collapse: collapse;
    background-color: white;
    border-radius: 8px;
    overflow: hidden;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    
    th, td {
      padding: ${PHI * 8}px ${PHI * 12}px;
      text-align: left;
      border-bottom: 1px solid ${props => props.theme.colors.background[300]};
    }
    
    th {
      background-color: ${props => props.theme.colors.primary[500]};
      color: white;
      font-weight: 600;
      font-size: 0.9rem;
    }
    
    td {
      color: ${props => props.theme.colors.text.secondary};
      font-size: 0.9rem;
    }
    
    tr:last-child td {
      border-bottom: none;
    }
  }
`;

const HighlightBox = styled.div`
  background-color: ${props => props.theme.colors.background[100]};
  border-left: 4px solid ${props => props.theme.colors.primary[500]};
  padding: ${PHI * 12}px;
  margin: ${PHI * 12}px 0;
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
  margin-top: ${PHI * 24}px;
  padding-top: ${PHI * 16}px;
  border-top: 1px solid ${props => props.theme.colors.background[300]};
  color: ${props => props.theme.colors.text.secondary};
  font-size: 0.9rem;
`;

export const AGBPage: React.FC = () => {
  const { t, i18n } = useTranslation();

  return (
    <AGBContainer>
      <DynamicSEO
        page="agb"
        customTitle="AGB - Allgemeine Geschäftsbedingungen | Recovery Office Deutschland"
        customDescription="Allgemeine Geschäftsbedingungen der Recovery Office Deutschland GmbH für Vermögensrückgewinnungsberatung und Finanzdienstleistungen"
        customKeywords="AGB, Allgemeine Geschäftsbedingungen, Recovery Office Deutschland, BaFin, Vermögensrückgewinnung, Geschäftsbedingungen"
      />
      
      <ContentWrapper>
        <PageHeader>
          <PageTitle>Allgemeine Geschäftsbedingungen (AGB)</PageTitle>
          <PageSubtitle>
            Recovery Office Deutschland GmbH<br/>
            Stand: {new Date().toLocaleDateString('de-DE', { year: 'numeric', month: 'long' })}
          </PageSubtitle>
        </PageHeader>

        {/* Table of Contents */}
        <TOCContainer>
          <TOCTitle>Inhaltsverzeichnis</TOCTitle>
          <TOCList>
            <li><a href="#anbieter">§ 1 Anbieter und Geltungsbereich</a></li>
            <li><a href="#leistungen">§ 2 Leistungsbeschreibung</a></li>
            <li><a href="#vertragsschluss">§ 3 Vertragsschluss</a></li>
            <li><a href="#honorar">§ 4 Honorar und Zahlungsbedingungen</a></li>
            <li><a href="#widerruf">§ 5 Widerrufsrecht</a></li>
            <li><a href="#pflichten">§ 6 Pflichten der Parteien</a></li>
            <li><a href="#haftung">§ 7 Haftung</a></li>
            <li><a href="#datenschutz">§ 8 Datenschutz und Vertraulichkeit</a></li>
            <li><a href="#kuendigung">§ 9 Kündigung</a></li>
            <li><a href="#schlussbestimmungen">§ 10 Schlussbestimmungen</a></li>
          </TOCList>
        </TOCContainer>

        {/* § 1 - Provider and Scope */}
        <LegalSection id="anbieter">
          <SectionTitle>§ 1 Anbieter und Geltungsbereich</SectionTitle>
          <LegalText>
            <p><strong>(1) Anbieter:</strong></p>
            <p>
              Recovery Office Deutschland GmbH<br/>
              {COMPANY_PROFILE_DE.address}<br/>
              {COMPANY_PROFILE_DE.registryId}<br/>
              E-Mail: {COMPANY_PROFILE_DE.email}<br/>
              Telefon: {GERMAN_CONTACT_INFO.phone}<br/>
              Aufsichtsbehörde: BaFin (Bundesanstalt für Finanzdienstleistungsaufsicht)<br/>
              Registrierungsnummer: {COMPANY_PROFILE_DE.businessNumber}
            </p>
            
            <p><strong>(2) Geltungsbereich:</strong></p>
            <p>
              Diese Allgemeinen Geschäftsbedingungen (AGB) gelten für alle Verträge über 
              Vermögensrückgewinnungsberatung und damit verbundene Finanzdienstleistungen zwischen der 
              Recovery Office Deutschland GmbH und ihren Kunden (nachfolgend "Kunde" oder "Auftraggeber").
            </p>
            
            <p><strong>(3) Verbraucherverträge:</strong></p>
            <p>
              Ist der Kunde Verbraucher im Sinne des § 13 BGB, gelten zusätzlich zu diesen AGB die 
              besonderen Verbraucherschutzbestimmungen nach deutschem Recht.
            </p>
          </LegalText>
        </LegalSection>

        {/* § 2 - Service Description */}
        <LegalSection id="leistungen">
          <SectionTitle>§ 2 Leistungsbeschreibung</SectionTitle>
          <LegalText>
            <p><strong>(1) Leistungsumfang:</strong></p>
            <p>Die Recovery Office Deutschland GmbH bietet folgende Hauptleistungen an:</p>
            <ul>
              <li><strong>Kryptowährungsrückgewinnung:</strong> Beratung und Unterstützung bei der Rückgewinnung von Kryptowährungsvermögen</li>
              <li><strong>Anlagebetrug-Recovery:</strong> Spezialisierte Beratung bei Investmentbetrug und Anlagenschäden</li>
              <li><strong>Finanzbetrug-Rückgewinnung:</strong> Umfassende Unterstützung bei verschiedenen Formen von Finanzbetrug</li>
              <li><strong>Regulatorische Beschwerdehilfe:</strong> Unterstützung bei Beschwerden gegenüber Aufsichtsbehörden</li>
            </ul>

            <SubSectionTitle>Leistungsübersicht und Preise</SubSectionTitle>
            <ServiceTable>
              <table>
                <thead>
                  <tr>
                    <th>Leistung</th>
                    <th>Beschreibung</th>
                    <th>Grundhonorar</th>
                    <th>Erfolgsbeteiligung</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Kryptowährungsrückgewinnung</strong></td>
                    <td>Vollständige Fallanalyse und Rückgewinnungsverfahren</td>
                    <td>{formatCurrencyByLanguage(850, 'de')}</td>
                    <td>15-25% bei Erfolg</td>
                  </tr>
                  <tr>
                    <td><strong>Anlagebetrug-Recovery</strong></td>
                    <td>Spezialisierte Investmentbetrug-Bearbeitung</td>
                    <td>{formatCurrencyByLanguage(650, 'de')}</td>
                    <td>15-20% bei Erfolg</td>
                  </tr>
                  <tr>
                    <td><strong>Finanzbetrug-Rückgewinnung</strong></td>
                    <td>Allgemeine Finanzbetrug-Unterstützung</td>
                    <td>{formatCurrencyByLanguage(450, 'de')}</td>
                    <td>10-20% bei Erfolg</td>
                  </tr>
                  <tr>
                    <td><strong>Erstberatung</strong></td>
                    <td>Kostenlose Erstberatung und Fallbewertung</td>
                    <td>Kostenfrei</td>
                    <td>-</td>
                  </tr>
                </tbody>
              </table>
            </ServiceTable>
            
            <p><strong>(2) Erfolgsorientierte Beratung:</strong></p>
            <p>
              Unsere Beratung erfolgt grundsätzlich erfolgsorientiert. Dies bedeutet, dass neben dem 
              Grundhonorar nur im Erfolgsfall eine zusätzliche Erfolgsbeteiligung berechnet wird. 
              Der Erfolg wird dabei individuell definiert und vertraglich festgehalten.
            </p>
          </LegalText>
        </LegalSection>

        {/* § 3 - Contract Formation */}
        <LegalSection id="vertragsschluss">
          <SectionTitle>§ 3 Vertragsschluss</SectionTitle>
          <LegalText>
            <p><strong>(1) Vertragsangebot:</strong></p>
            <p>
              Der Vertrag kommt durch die Annahme unseres schriftlichen Angebots durch den Kunden zustande. 
              Das Angebot ist 14 Tage ab Erstellung bindend.
            </p>
            
            <p><strong>(2) Auftragsbestätigung:</strong></p>
            <p>
              Nach Vertragsschluss erhalten Sie eine schriftliche Auftragsbestätigung mit den wesentlichen 
              Vertragsinhalten, einschließlich der zu erbringenden Leistungen und der vereinbarten Vergütung.
            </p>
            
            <p><strong>(3) Voraussetzungen:</strong></p>
            <p>
              Der Vertragsschluss setzt voraus:
            </p>
            <ul>
              <li>Vollständige und wahrheitsgemäße Angaben des Kunden</li>
              <li>Vorlage aller relevanten Unterlagen</li>
              <li>Identitätsnachweis gemäß GwG (Geldwäschegesetz)</li>
              <li>Einverständnis zur Datenverarbeitung nach DSGVO</li>
            </ul>
          </LegalText>
        </LegalSection>

        {/* § 4 - Fees and Payment */}
        <LegalSection id="honorar">
          <SectionTitle>§ 4 Honorar und Zahlungsbedingungen</SectionTitle>
          <LegalText>
            <p><strong>(1) Honorarstruktur:</strong></p>
            <p>
              Das Honorar setzt sich zusammen aus:
            </p>
            <ul>
              <li><strong>Grundhonorar:</strong> Festpreis je nach Leistungsart (siehe § 2)</li>
              <li><strong>Erfolgsbeteiligung:</strong> Prozentsatz der rückgewonnenen Summe</li>
              <li><strong>Auslagen:</strong> Angemessene, nachgewiesene Drittkosten</li>
            </ul>
            
            <p><strong>(2) Zahlungsmodalitäten:</strong></p>
            <p>
              Das Grundhonorar ist bei Vertragsschluss fällig. Die Erfolgsbeteiligung wird nach 
              erfolgreich abgeschlossenem Verfahren in Rechnung gestellt. Zahlungsziel: 14 Tage netto.
            </p>
            
            <p><strong>(3) Erfolgsdefinition:</strong></p>
            <p>
              Als Erfolg gilt die tatsächliche Rückgewinnunn von Vermögenswerten oder die erfolgreiche 
              Durchsetzung von Ansprüchen gegenüber Dritten. Die genaue Definition wird individualvertraglich vereinbart.
            </p>
            
            <HighlightBox>
              <p><strong>Wichtiger Hinweis:</strong> Bei Verbraucherverträgen besteht ein gesetzliches Widerrufsrecht 
              von 14 Tagen. Bereits erbrachte Leistungen werden entsprechend abgerechnet.</p>
            </HighlightBox>
          </LegalText>
        </LegalSection>

        {/* § 5 - Right of Withdrawal */}
        <LegalSection id="widerruf">
          <SectionTitle>§ 5 Widerrufsrecht für Verbraucher</SectionTitle>
          <LegalText>
            <p><strong>Widerrufsbelehrung:</strong></p>
            <p>
              Sie haben das Recht, binnen vierzehn Tagen ohne Angabe von Gründen diesen Vertrag zu widerrufen. 
              Die Widerrufsfrist beträgt vierzehn Tage ab dem Tag des Vertragsschlusses.
            </p>
            
            <p><strong>Ausübung des Widerrufs:</strong></p>
            <p>
              Um Ihr Widerrufsrecht auszuüben, müssen Sie uns mittels einer eindeutigen Erklärung 
              (z.B. ein mit der Post versandter Brief oder E-Mail) über Ihren Entschluss, diesen Vertrag 
              zu widerrufen, informieren:
            </p>
            
            <p>
              <strong>Recovery Office Deutschland GmbH</strong><br/>
              {COMPANY_PROFILE_DE.address}<br/>
              E-Mail: {COMPANY_PROFILE_DE.email}
            </p>
            
            <p><strong>Folgen des Widerruf:</strong></p>
            <p>
              Wenn Sie diesen Vertrag widerrufen, haben wir Ihnen alle Zahlungen, die wir von Ihnen erhalten haben, 
              unverzüglich und spätestens binnen vierzehn Tagen ab dem Tag zurückzuzahlen, an dem die Mitteilung 
              über Ihren Widerruf dieses Vertrags bei uns eingegangen ist.
            </p>
          </LegalText>
        </LegalSection>

        {/* § 6 - Obligations of the Parties */}
        <LegalSection id="pflichten">
          <SectionTitle>§ 6 Pflichten der Parteien</SectionTitle>
          <LegalText>
            <p><strong>(1) Unsere Pflichten:</strong></p>
            <ul>
              <li>Professionelle und sorgfältige Beratung nach dem Stand der Technik</li>
              <li>Einhaltung der berufsrechtlichen Bestimmungen</li>
              <li>Wahrung der Vertraulichkeit</li>
              <li>Regelmäßige Kommunikation über den Bearbeitungsstand</li>
              <li>Dokumentation aller Beratungsschritte</li>
            </ul>
            
            <p><strong>(2) Pflichten des Kunden:</strong></p>
            <ul>
              <li>Vollständige und wahrheitsgemäße Informationen</li>
              <li>Rechtzeitige Bereitstellung aller erforderlichen Unterlagen</li>
              <li>Mitwirkung bei der Aufklärung des Sachverhalts</li>
              <li>Fristgerechte Zahlung der vereinbarten Vergütung</li>
              <li>Mitteilung aller relevanten Änderungen</li>
            </ul>
            
            <p><strong>(3) Zusammenarbeit:</strong></p>
            <p>
              Der Erfolg unserer Beratung hängt wesentlich von der vertrauensvollen Zusammenarbeit 
              und der vollständigen Information durch den Kunden ab.
            </p>
          </LegalText>
        </LegalSection>

        {/* § 7 - Liability */}
        <LegalSection id="haftung">
          <SectionTitle>§ 7 Haftung</SectionTitle>
          <LegalText>
            <p><strong>(1) Berufshaftpflichtversicherung:</strong></p>
            <p>
              Wir verfügen über eine Berufshaftpflichtversicherung bei Lloyd's of London mit einer 
              Deckungssumme von {formatCurrencyByLanguage(12750000, 'de')} pro Versicherungsfall.
            </p>
            
            <p><strong>(2) Haftungsbeschränkung:</strong></p>
            <p>
              Unsere Haftung ist auf Fälle von Vorsatz und grober Fahrlässigkeit beschränkt. 
              Bei leichter Fahrlässigkeit haften wir nur bei der Verletzung wesentlicher Vertragspflichten, 
              und zwar begrenzt auf den vorhersehbaren, typischerweise eintretenden Schaden.
            </p>
            
            <p><strong>(3) Erfolgsgarantie:</strong></p>
            <p>
              Eine Erfolgsgarantie für die Rückgewinnung von Vermögenswerten kann nicht übernommen werden. 
              Der Erfolg hängt von verschiedenen Faktoren ab, die außerhalb unserer Kontrolle liegen können.
            </p>
            
            <HighlightBox>
              <p><strong>Risikohinweis:</strong> Vermögensrückgewinnung ist ein komplexer Prozess und kann 
              nicht in allen Fällen erfolgreich sein. Wir beraten Sie transparent über die Erfolgsaussichten 
              in Ihrem individuellen Fall.</p>
            </HighlightBox>
          </LegalText>
        </LegalSection>

        {/* § 8 - Data Protection */}
        <LegalSection id="datenschutz">
          <SectionTitle>§ 8 Datenschutz und Vertraulichkeit</SectionTitle>
          <LegalText>
            <p><strong>(1) Datenschutz:</strong></p>
            <p>
              Wir verarbeiten Ihre personenbezogenen Daten ausschließlich nach den Bestimmungen der 
              DSGVO und des Bundesdatenschutzgesetzes (BDSG). Detaillierte Informationen finden Sie in 
              unserer <a href="/datenschutz">Datenschutzerklärung</a>.
            </p>
            
            <p><strong>(2) Vertraulichkeit:</strong></p>
            <p>
              Wir verpflichten uns zur strengen Vertraulichkeit über alle uns im Rahmen der Beratung 
              bekannt werdenden Informationen. Diese Verpflichtung besteht auch nach Beendigung des 
              Beratungsverhältnisses fort.
            </p>
            
            <p><strong>(3) Datenweitergabe:</strong></p>
            <p>
              Eine Weitergabe von Daten an Dritte erfolgt nur mit Ihrer ausdrücklichen Einwilligung oder 
              soweit dies zur Erfüllung unserer Beratungsleistungen erforderlich ist (z.B. an Anwälte, Banken).
            </p>
          </LegalText>
        </LegalSection>

        {/* § 9 - Termination */}
        <LegalSection id="kuendigung">
          <SectionTitle>§ 9 Kündigung</SectionTitle>
          <LegalText>
            <p><strong>(1) Ordentliche Kündigung:</strong></p>
            <p>
              Beide Parteien können den Beratungsvertrag mit einer Frist von vier Wochen zum Monatsende kündigen.
            </p>
            
            <p><strong>(2) Außerordentliche Kündigung:</strong></p>
            <p>
              Eine fristlose Kündigung ist bei wichtigem Grund möglich, insbesondere bei:
            </p>
            <ul>
              <li>Wesentlicher Verletzung der Vertragspflichten</li>
              <li>Unzumutbarer Störung des Vertrauensverhältnisses</li>
              <li>Zahlungsverzug von mehr als zwei Monaten</li>
            </ul>
            
            <p><strong>(3) Abrechnung:</strong></p>
            <p>
              Im Falle der Kündigung werden bereits erbrachte Leistungen nach Aufwand abgerechnet.
            </p>
          </LegalText>
        </LegalSection>

        {/* § 10 - Final Provisions */}
        <LegalSection id="schlussbestimmungen">
          <SectionTitle>§ 10 Schlussbestimmungen</SectionTitle>
          <LegalText>
            <p><strong>(1) Anwendbares Recht:</strong></p>
            <p>
              Auf diese AGB und alle daraus entstehenden Rechtsverhältnisse findet ausschließlich 
              deutsches Recht Anwendung.
            </p>
            
            <p><strong>(2) Gerichtsstand:</strong></p>
            <p>
              Gerichtsstand für alle Streitigkeiten aus und im Zusammenhang mit diesem Vertrag ist Berlin, 
              sofern der Kunde Kaufmann, juristische Person des öffentlichen Rechts oder 
              öffentlich-rechtliches Sondervermögen ist.
            </p>
            
            <p><strong>(3) Streitbeilegung:</strong></p>
            <p>
              Bei Streitigkeiten mit Verbrauchern kann die Europäische Online-Streitbeilegungsplattform 
              genutzt werden: <a href="https://ec.europa.eu/consumers/odr/" target="_blank" rel="noopener noreferrer">https://ec.europa.eu/consumers/odr/</a>
            </p>
            
            <p><strong>(4) Salvatorische Klausel:</strong></p>
            <p>
              Sollten einzelne Bestimmungen dieser AGB unwirksam oder undurchführbar sein oder werden, 
              bleibt die Gültigkeit der übrigen Bestimmungen unberührt.
            </p>
          </LegalText>
        </LegalSection>

        <LastUpdated>
          <p>
            <strong>Stand:</strong> {new Date().toLocaleDateString('de-DE', {
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}
          </p>
          <p>
            <strong>Version:</strong> 1.0 | Recovery Office Deutschland GmbH
          </p>
        </LastUpdated>
      </ContentWrapper>
    </AGBContainer>
  );
};
