/**
 * Datenschutzerklärung - German Privacy Policy (DSGVO Compliant)
 * 
 * Comprehensive German privacy policy compliant with DSGVO 
 * (Datenschutz-Grundverordnung) and German data protection laws.
 */

import React from 'react';
import styled from 'styled-components';
import { useTranslation } from 'react-i18next';
import DynamicSEO from '../../../components/SEO/DynamicSEO';
import { COMPANY_PROFILE_DE, GERMAN_CONTACT_INFO } from '../../../constants/companyProfile.de';
import { PHI } from '../../../constants/sacred-geometry';

// Styled Components (consistent with other legal pages)
const DatenschutzContainer = styled.div`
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
  scroll-margin-top: 100px;
  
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

const DataTable = styled.div`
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

const ContactCard = styled.div`
  background-color: ${props => props.theme.colors.background[100]};
  padding: ${PHI * 12}px;
  border-radius: 8px;
  margin: ${PHI * 12}px 0;
  border: 1px solid ${props => props.theme.colors.background[300]};
`;

const LastUpdated = styled.div`
  text-align: center;
  margin-top: ${PHI * 24}px;
  padding-top: ${PHI * 16}px;
  border-top: 1px solid ${props => props.theme.colors.background[300]};
  color: ${props => props.theme.colors.text.secondary};
  font-size: 0.9rem;
`;

export const DatenschutzPage: React.FC = () => {
  const { t, i18n } = useTranslation();

  return (
    <DatenschutzContainer>
      <DynamicSEO
        page="datenschutz"
        customTitle="Datenschutzerklärung | Recovery Office Deutschland"
        customDescription="Datenschutzerklärung der Recovery Office Deutschland GmbH gemäß DSGVO - Transparente Information über Datenverarbeitung bei Vermögensrückgewinnungsberatung"
        customKeywords="Datenschutzerklärung, DSGVO, Recovery Office Deutschland, Datenschutz, Vermögensrückgewinnung, BaFin"
      />
      
      <ContentWrapper>
        <PageHeader>
          <PageTitle>Datenschutzerklärung</PageTitle>
          <PageSubtitle>
            Informationen zur Verarbeitung personenbezogener Daten<br/>
            gemäß Art. 13, 14 DSGVO
          </PageSubtitle>
        </PageHeader>

        {/* Table of Contents */}
        <TOCContainer>
          <TOCTitle>Übersicht</TOCTitle>
          <TOCList>
            <li><a href="#verantwortlicher">1. Verantwortlicher für die Datenverarbeitung</a></li>
            <li><a href="#datenschutzbeauftragter">2. Datenschutzbeauftragter</a></li>
            <li><a href="#datenarten">3. Arten der verarbeiteten Daten</a></li>
            <li><a href="#rechtsgrundlagen">4. Rechtsgrundlagen der Verarbeitung</a></li>
            <li><a href="#zwecke">5. Zwecke der Datenverarbeitung</a></li>
            <li><a href="#dritte">6. Weitergabe an Dritte</a></li>
            <li><a href="#aufbewahrung">7. Speicherdauer</a></li>
            <li><a href="#rechte">8. Ihre Rechte als betroffene Person</a></li>
            <li><a href="#sicherheit">9. Datensicherheit</a></li>
            <li><a href="#cookies">10. Cookies und Tracking</a></li>
            <li><a href="#kontakt">11. Kontakt und Beschwerden</a></li>
          </TOCList>
        </TOCContainer>

        {/* 1. Data Controller */}
        <LegalSection id="verantwortlicher">
          <SectionTitle>1. Verantwortlicher für die Datenverarbeitung</SectionTitle>
          <ContactCard>
            <LegalText>
              <p><strong>Recovery Office Deutschland GmbH</strong><br/>
              {COMPANY_PROFILE_DE.address}<br/>
              Telefon: {GERMAN_CONTACT_INFO.phone}<br/>
              E-Mail: {COMPANY_PROFILE_DE.email}</p>
              
              <p><strong>Geschäftsführer:</strong> James Richardson<br/>
              <strong>Registergericht:</strong> {COMPANY_PROFILE_DE.registryId}<br/>
              <strong>BaFin-Registrierung:</strong> {COMPANY_PROFILE_DE.businessNumber}</p>
            </LegalText>
          </ContactCard>
        </LegalSection>

        {/* 2. Data Protection Officer */}
        <LegalSection id="datenschutzbeauftragter">
          <SectionTitle>2. Datenschutzbeauftragter</SectionTitle>
          <LegalText>
            <p>
              Unser externes Datenschutzteam erreichen Sie unter:
            </p>
            <ContactCard>
              <p>
                <strong>Datenschutz Recovery Office Deutschland GmbH</strong><br/>
                E-Mail: datenschutz@recovery-office.com<br/>
                Telefon: {GERMAN_CONTACT_INFO.phone} (Durchwahl -101)
              </p>
            </ContactCard>
          </LegalText>
        </LegalSection>

        {/* 3. Types of Data */}
        <LegalSection id="datenarten">
          <SectionTitle>3. Arten der verarbeiteten Daten</SectionTitle>
          <LegalText>
            <p>Wir verarbeiten folgende Kategorien personenbezogener Daten:</p>
            
            <DataTable>
              <table>
                <thead>
                  <tr>
                    <th>Datenkategorie</th>
                    <th>Beispiele</th>
                    <th>Sensitivität</th>
                    <th>Zweck</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Stammdaten</strong></td>
                    <td>Name, Adresse, Geburtsdatum, Kontaktdaten</td>
                    <td>Normal</td>
                    <td>Vertragsabwicklung, Identifikation</td>
                  </tr>
                  <tr>
                    <td><strong>Finanzdaten</strong></td>
                    <td>Bankverbindungen, Verlustbeträge, Transaktionshistorie</td>
                    <td>Hoch</td>
                    <td>Beratung, Rückgewinnungsverfahren</td>
                  </tr>
                  <tr>
                    <td><strong>Kommunikationsdaten</strong></td>
                    <td>E-Mails, Telefonate, Gesprächsnotizen</td>
                    <td>Normal</td>
                    <td>Beratung, Dokumentation</td>
                  </tr>
                  <tr>
                    <td><strong>Technische Daten</strong></td>
                    <td>IP-Adresse, Browser-Info, Cookies</td>
                    <td>Normal</td>
                    <td>Website-Funktionalität, Sicherheit</td>
                  </tr>
                  <tr>
                    <td><strong>Vertragsdaten</strong></td>
                    <td>Beratungsverträge, Vollmachten</td>
                    <td>Normal</td>
                    <td>Vertragserfüllung, Rechtssicherheit</td>
                  </tr>
                </tbody>
              </table>
            </DataTable>
          </LegalText>
        </LegalSection>

        {/* 4. Legal Basis */}
        <LegalSection id="rechtsgrundlagen">
          <SectionTitle>4. Rechtsgrundlagen der Verarbeitung</SectionTitle>
          <LegalText>
            <p>Die Verarbeitung Ihrer personenbezogenen Daten erfolgt auf Grundlage folgender Rechtsgrundlagen der DSGVO:</p>
            
            <ul>
              <li><strong>Art. 6 Abs. 1 lit. b DSGVO (Vertragserfüllung):</strong> Zur Durchführung der Beratungsleistungen und Vertragsabwicklung</li>
              <li><strong>Art. 6 Abs. 1 lit. c DSGVO (Rechtliche Verpflichtung):</strong> Zur Erfüllung aufsichtsrechtlicher und steuerlicher Pflichten (BaFin, GwG, AO)</li>
              <li><strong>Art. 6 Abs. 1 lit. f DSGVO (Berechtigte Interessen):</strong> Zur Geltendmachung rechtlicher Ansprüche, IT-Sicherheit, Betrugsschutz</li>
              <li><strong>Art. 6 Abs. 1 lit. a DSGVO (Einwilligung):</strong> Für Marketing-Kommunikation und optionale Services</li>
            </ul>
            
            <HighlightBox>
              <p><strong>Berechtigte Interessen (Art. 6 Abs. 1 lit. f DSGVO):</strong></p>
              <p>Unsere berechtigten Interessen umfassen die ordnungsgemäße Geschäftsabwicklung, 
              die Verhinderung von Betrug und Geldwäsche sowie die Durchsetzung von Forderungen. 
              Diese Interessen überwiegen regelmäßig Ihre Interessen am Schutz Ihrer Daten.</p>
            </HighlightBox>
          </LegalText>
        </LegalSection>

        {/* 5. Processing Purposes */}
        <LegalSection id="zwecke">
          <SectionTitle>5. Zwecke der Datenverarbeitung</SectionTitle>
          <LegalText>
            <p>Wir verarbeiten Ihre Daten für folgende Zwecke:</p>
            
            <SubSectionTitle>Hauptzwecke (Vertragserfüllung)</SubSectionTitle>
            <ul>
              <li>Erbringung der Beratungsleistungen zur Vermögensrückgewinnung</li>
              <li>Analyse von Betrugsfällen und Entwicklung von Rückgewinnungsstrategien</li>
              <li>Kommunikation mit Behörden, Banken und anderen beteiligten Stellen</li>
              <li>Erstellung von Gutachten und Expertisen</li>
              <li>Verfolgung rechtlicher Ansprüche</li>
            </ul>
            
            <SubSectionTitle>Compliance und Aufsicht</SubSectionTitle>
            <ul>
              <li>Erfüllung der BaFin-Meldepflichten</li>
              <li>Geldwäsche-Prävention gemäß GwG</li>
              <li>Steuerliche Dokumentationspflichten</li>
              <li>Berufshaftpflicht-Dokumentation</li>
            </ul>
            
            <SubSectionTitle>Sekundärzwecke</SubSectionTitle>
            <ul>
              <li>Verbesserung unserer Beratungsleistungen</li>
              <li>Statistische Auswertungen (anonymisiert)</li>
              <li>Marketing und Kundeninformation (mit Einwilligung)</li>
              <li>IT-Sicherheit und Betrugsschutz</li>
            </ul>
          </LegalText>
        </LegalSection>

        {/* 6. Third Party Sharing */}
        <LegalSection id="dritte">
          <SectionTitle>6. Weitergabe an Dritte</SectionTitle>
          <LegalText>
            <p>Eine Übermittlung Ihrer personenbezogenen Daten an Dritte erfolgt nur in folgenden Fällen:</p>
            
            <SubSectionTitle>Auftragsverarbeiter</SubSectionTitle>
            <ul>
              <li><strong>IT-Dienstleister:</strong> Hosting, Cloud-Services, E-Mail-Systeme (EU/EWR)</li>
              <li><strong>Steuerberater:</strong> Buchführung und Steuererklärungen</li>
              <li><strong>Rechtsanwälte:</strong> Bei rechtlichen Verfahren</li>
              <li><strong>Versicherungen:</strong> Berufshaftpflicht-Schadensmeldungen</li>
            </ul>
            
            <SubSectionTitle>Berechtigte Empfänger</SubSectionTitle>
            <ul>
              <li><strong>Banken und Finanzinstitute:</strong> Zur Durchführung von Rückgewinnungsverfahren</li>
              <li><strong>Behörden:</strong> BaFin, Polizei, Staatsanwaltschaft (bei gesetzlicher Verpflichtung)</li>
              <li><strong>Gerichte:</strong> Bei gerichtlichen Verfahren</li>
            </ul>
            
            <HighlightBox>
              <p><strong>Internationale Übermittlungen:</strong></p>
              <p>Übermittlungen in Drittländer erfolgen nur bei angemessenem Datenschutzniveau oder 
              mit geeigneten Garantien (Standardvertragsklauseln, Adequacy Decision). 
              Alle Auftragsverarbeiter sind vertraglich zur DSGVO-Compliance verpflichtet.</p>
            </HighlightBox>
          </LegalText>
        </LegalSection>

        {/* 7. Data Retention */}
        <LegalSection id="aufbewahrung">
          <SectionTitle>7. Speicherdauer</SectionTitle>
          <LegalText>
            <p>Wir speichern Ihre Daten nur so lange, wie dies für die Zweckerreichung erforderlich ist:</p>
            
            <DataTable>
              <table>
                <thead>
                  <tr>
                    <th>Datentyp</th>
                    <th>Aufbewahrungsdauer</th>
                    <th>Rechtsgrundlage</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Beratungsunterlagen</td>
                    <td>10 Jahre nach Vertragsende</td>
                    <td>§ 257 HGB, BaFin-Vorgaben</td>
                  </tr>
                  <tr>
                    <td>Buchführungsunterlagen</td>
                    <td>10 Jahre</td>
                    <td>§ 257 HGB, § 147 AO</td>
                  </tr>
                  <tr>
                    <td>GwG-Identifikationsdaten</td>
                    <td>5 Jahre nach Vertragsende</td>
                    <td>§ 8 GwG</td>
                  </tr>
                  <tr>
                    <td>Marketing-Einwilligungen</td>
                    <td>Bis zum Widerruf</td>
                    <td>Art. 7 DSGVO</td>
                  </tr>
                  <tr>
                    <td>Website-Cookies</td>
                    <td>Gemäß Cookie-Richtlinie</td>
                    <td>Art. 6 Abs. 1 lit. f DSGVO</td>
                  </tr>
                </tbody>
              </table>
            </DataTable>
            
            <p><strong>Löschung:</strong> Nach Ablauf der Aufbewahrungsfristen werden Ihre Daten sicher gelöscht 
            oder anonymisiert, sofern keine gesetzlichen Aufbewahrungspflichten entgegenstehen.</p>
          </LegalText>
        </LegalSection>

        {/* 8. Rights */}
        <LegalSection id="rechte">
          <SectionTitle>8. Ihre Rechte als betroffene Person</SectionTitle>
          <LegalText>
            <p>Nach der DSGVO stehen Ihnen folgende Rechte zu:</p>
            
            <SubSectionTitle>Auskunftsrecht (Art. 15 DSGVO)</SubSectionTitle>
            <p>Sie haben das Recht, Auskunft über die zu Ihrer Person gespeicherten Daten zu erhalten.</p>
            
            <SubSectionTitle>Berichtigungsrecht (Art. 16 DSGVO)</SubSectionTitle>
            <p>Sie haben das Recht, die Berichtigung unrichtiger oder Vervollständigung unvollständiger Daten zu verlangen.</p>
            
            <SubSectionTitle>Löschungsrecht (Art. 17 DSGVO)</SubSectionTitle>
            <p>Sie haben das Recht auf Löschung Ihrer Daten, sofern keine gesetzlichen Aufbewahrungspflichten entgegenstehen.</p>
            
            <SubSectionTitle>Einschränkungsrecht (Art. 18 DSGVO)</SubSectionTitle>
            <p>Sie haben das Recht, die Einschränkung der Verarbeitung zu verlangen.</p>
            
            <SubSectionTitle>Widerspruchsrecht (Art. 21 DSGVO)</SubSectionTitle>
            <p>Sie haben das Recht, der Verarbeitung aus berechtigten Interessen zu widersprechen.</p>
            
            <SubSectionTitle>Datenübertragbarkeit (Art. 20 DSGVO)</SubSectionTitle>
            <p>Sie haben das Recht, Ihre Daten in einem strukturierten, maschinenlesbaren Format zu erhalten.</p>
            
            <HighlightBox>
              <p><strong>Ausübung Ihrer Rechte:</strong></p>
              <p>Zur Ausübung Ihrer Rechte wenden Sie sich bitte an: <strong>datenschutz@recovery-office.com</strong></p>
              <p>Wir werden Ihre Anfrage innerhalb eines Monats bearbeiten und Sie über das Ergebnis informieren.</p>
            </HighlightBox>
          </LegalText>
        </LegalSection>

        {/* 9. Data Security */}
        <LegalSection id="sicherheit">
          <SectionTitle>9. Datensicherheit</SectionTitle>
          <LegalText>
            <p>Wir haben umfangreiche technische und organisatorische Maßnahmen zum Schutz Ihrer Daten getroffen:</p>
            
            <SubSectionTitle>Technische Schutzmaßnahmen</SubSectionTitle>
            <ul>
              <li>256-Bit SSL/TLS-Verschlüsselung für alle Datenübertragungen</li>
              <li>Ende-zu-Ende-Verschlüsselung für sensible Kommunikation</li>
              <li>Sichere Cloud-Infrastruktur in deutschen Rechenzentren</li>
              <li>Regelmäßige Sicherheitsupdates und Penetrationstests</li>
              <li>Multi-Faktor-Authentifizierung für alle Systemzugänge</li>
            </ul>
            
            <SubSectionTitle>Organisatorische Maßnahmen</SubSectionTitle>
            <ul>
              <li>Strenge Zugriffskontrolle nach dem Need-to-know-Prinzip</li>
              <li>Regelmäßige Mitarbeiterschulungen zum Datenschutz</li>
              <li>Vertraulichkeitsverpflichtungen für alle Mitarbeiter</li>
              <li>Datenschutz-Folgenabschätzung bei neuen Verarbeitungsprozessen</li>
              <li>Incident-Response-Plan für Datenschutzverletzungen</li>
            </ul>
            
            <HighlightBox>
              <p><strong>ISO 27001 Orientierung:</strong> Unsere Sicherheitsmaßnahmen orientieren sich an 
              internationalen Standards und werden regelmäßig durch externe Experten überprüft.</p>
            </HighlightBox>
          </LegalText>
        </LegalSection>

        {/* 10. Cookies */}
        <LegalSection id="cookies">
          <SectionTitle>10. Cookies und Tracking</SectionTitle>
          <LegalText>
            <p>Unsere Website verwendet verschiedene Arten von Cookies:</p>
            
            <SubSectionTitle>Notwendige Cookies</SubSectionTitle>
            <p>Diese Cookies sind für die Grundfunktionen der Website erforderlich und können nicht deaktiviert werden:</p>
            <ul>
              <li>Session-Management</li>
              <li>Sicherheits-Token</li>
              <li>Spracheinstellungen</li>
              <li>Cookie-Consent-Status</li>
            </ul>
            
            <SubSectionTitle>Analyse-Cookies (mit Einwilligung)</SubSectionTitle>
            <p>Diese Cookies helfen uns, die Website-Nutzung zu verstehen:</p>
            <ul>
              <li>Google Analytics (anonymisiert)</li>
              <li>Website-Performance-Monitoring</li>
              <li>A/B-Testing (anonymisiert)</li>
            </ul>
            
            <SubSectionTitle>Marketing-Cookies (mit Einwilligung)</SubSectionTitle>
            <p>Diese Cookies ermöglichen personalisierte Werbung:</p>
            <ul>
              <li>Google Ads Conversion-Tracking</li>
              <li>Social Media Retargeting</li>
            </ul>
            
            <HighlightBox>
              <p><strong>Cookie-Verwaltung:</strong> Sie können Ihre Cookie-Einstellungen jederzeit in unserem 
              Cookie-Banner anpassen oder über die Browser-Einstellungen verwalten.</p>
            </HighlightBox>
          </LegalText>
        </LegalSection>

        {/* 11. Contact and Complaints */}
        <LegalSection id="kontakt">
          <SectionTitle>11. Kontakt und Beschwerden</SectionTitle>
          <LegalText>
            <SubSectionTitle>Datenschutz-Anfragen</SubSectionTitle>
            <ContactCard>
              <p>
                <strong>E-Mail:</strong> datenschutz@recovery-office.com<br/>
                <strong>Telefon:</strong> {GERMAN_CONTACT_INFO.phone}<br/>
                <strong>Post:</strong> Recovery Office Deutschland GmbH, Datenschutz, {COMPANY_PROFILE_DE.address}
              </p>
            </ContactCard>
            
            <SubSectionTitle>Aufsichtsbehörde</SubSectionTitle>
            <p>Sie haben das Recht, sich bei der zuständigen Aufsichtsbehörde zu beschweren:</p>
            <ContactCard>
              <p>
                <strong>Berliner Beauftragte für Datenschutz und Informationsfreiheit</strong><br/>
                Friedrichstraße 219<br/>
                10969 Berlin<br/>
                Telefon: +49 30 13889-0<br/>
                E-Mail: mailbox@datenschutz-berlin.de<br/>
                Website: <a href="https://www.datenschutz-berlin.de" target="_blank" rel="noopener noreferrer">www.datenschutz-berlin.de</a>
              </p>
            </ContactCard>
          </LegalText>
        </LegalSection>

        <LastUpdated>
          <p>
            <strong>Stand dieser Datenschutzerklärung:</strong> {new Date().toLocaleDateString('de-DE', {
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}
          </p>
          <p>
            <strong>Version:</strong> 2.0 | Recovery Office Deutschland GmbH
          </p>
        </LastUpdated>
      </ContentWrapper>
    </DatenschutzContainer>
  );
};
