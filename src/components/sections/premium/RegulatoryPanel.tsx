import React from 'react';
import { useTranslation } from 'react-i18next';
import styled from 'styled-components';
import { PREMIUM_SPACING } from '../../../design-system/tokens';
import { PREMIUM_COLORS } from '../../../design-system/tokens/colors.premium';
import { Container } from '../../../design-system/components/layout/Container';
import { Grid } from '../../../design-system/components/layout/Grid';
import { GridItem } from '../../../design-system/components/layout/GridItem';

const PanelSection = styled.section`
  padding: ${PREMIUM_SPACING.xxxl}px 0;
  background: ${props => props.theme.gradients?.regulatory || 'linear-gradient(135deg, #0A4021 0%, #2c5282 40%, #081A3D 100%)'};
  position: relative;
  color: white;

  /* subtle premium pattern overlay for depth without hurting contrast */
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: ${props => props.theme.patterns?.subtle || 'radial-gradient(circle at 20% 10%, rgba(212, 175, 55, 0.06) 0%, transparent 45%), radial-gradient(circle at 80% 90%, rgba(212, 175, 55, 0.04) 0%, transparent 50%), linear-gradient(0deg, rgba(255, 255, 255, 0.03), rgba(255, 255, 255, 0.03))'};
    pointer-events: none;
  }
`;

const PanelTitle = styled.h2`
  font-size: 2.25rem;
  font-weight: 700;
  margin-bottom: ${PREMIUM_SPACING.xl}px;
  text-align: center;
  color: ${PREMIUM_COLORS.BASE_COLORS.ivory[50]};
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.35);
`;

const CredentialCard = styled.div`
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.14), rgba(255, 255, 255, 0.08));
  border-radius: 16px;
  padding: ${PREMIUM_SPACING.xl}px ${PREMIUM_SPACING.lg}px;
  height: 100%;
  display: flex;
  flex-direction: column;
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.22);
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.25);
  transition: transform 0.25s ease, box-shadow 0.25s ease;
  
  &:hover {
    transform: translateY(-6px);
    box-shadow: 0 18px 36px rgba(0, 0, 0, 0.3);
  }
`;

const IconContainer = styled.div`
  margin-bottom: ${PREMIUM_SPACING.md}px;
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8px;
  background: rgba(255, 255, 255, 0.06);
  border-radius: 12px;
  
  img {
    max-height: 100%;
    max-width: 100%;
    width: auto;
    height: auto;
    object-fit: contain;
    transition: transform 0.3s ease;
  }
  
  &:hover img {
    transform: scale(1.05);
  }
`;

const CredentialTitle = styled.h3`
  font-size: 1.25rem;
  font-weight: 700;
  margin-bottom: ${PREMIUM_SPACING.sm}px;
  color: ${PREMIUM_COLORS.BASE_COLORS.ivory[50]};
`;

const CredentialDescription = styled.p`
  font-size: 1rem;
  line-height: 1.7;
  color: rgba(255, 255, 255, 0.9);
  margin: 0;
`;

const DisclaimerText = styled.p`
  font-size: 0.95rem;
  color: rgba(255, 255, 255, 0.8);
  text-align: center;
  margin-top: ${PREMIUM_SPACING.xxxl}px;
  font-style: italic;
`;

const RegistrationNumber = styled.div`
  display: inline-flex;
  align-items: center;
  margin-top: ${PREMIUM_SPACING.sm}px;
  padding: 4px 10px;
  background: rgba(255, 255, 255, 0.16);
  border-radius: 6px;
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.95);
  
  svg {
    margin-right: 6px;
    height: 16px;
    width: 16px;
    color: ${props => props.theme.colors.accent.gold};
  }
`;

// Registration Icon component
const RegistrationIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path 
      d="M9 11L11 13L15 9M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" 
      stroke="currentColor" 
      strokeWidth="1.5" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    />
  </svg>
);

// Professional regulatory credentials data
const REGULATORY_CREDENTIALS = [
  {
    id: 1,
    titleKey: "credentials.fca.title",
    defaultTitle: "Financial Conduct Authority (FCA)",
    descriptionKey: "credentials.fca.description",
    defaultDescription: "We are authorized and regulated by the Financial Conduct Authority (FCA) to provide financial recovery services.",
    icon: <img src="https://i.ibb.co/twTqPfY3/FCA-Badge-resize.png" alt="FCA Official Badge" />,
    registrationNumber: "FRN: 836358"
  },
  {
    id: 2,
    titleKey: "credentials.iafci.title",
    defaultTitle: "International Association of Financial Crime Investigators",
    descriptionKey: "credentials.iafci.description", 
    defaultDescription: "Member of the IAFCI, providing specialized expertise in financial fraud investigation and asset recovery.",
    icon: <img src="https://images2.imgbox.com/07/b8/FqD1iMOl_o.png" alt="IAFCI Badge" />,
    registrationNumber: "Member ID: IAFCI-32584"
  },
  {
    id: 3,
    titleKey: "credentials.bafin.title",
    defaultTitle: "BaFin Registration",
    descriptionKey: "credentials.bafin.description",
    defaultDescription: "Registered with Germany's Federal Financial Supervisory Authority for cross-border asset recovery operations.",
    icon: <img src="https://images2.imgbox.com/bf/bf/cfuajGnV_o.png" alt="BaFin Badge" />,
    registrationNumber: "Ref: BAF-2023-FR-8847"
  }
];

interface RegulatoryPanelProps {
  title?: string;
  credentials?: typeof REGULATORY_CREDENTIALS;
  disclaimer?: string;
}

export const RegulatoryPanel: React.FC<RegulatoryPanelProps> = ({
  title,
  credentials = REGULATORY_CREDENTIALS,
  disclaimer
}) => {
  const { t } = useTranslation();
  
  return (
    <PanelSection>
      <Container>
        <PanelTitle>{title || t('credentials.title', 'Our Regulatory Credentials')}</PanelTitle>
        
        <Grid
          templateColumns={{
            base: 'repeat(1, 1fr)',
            md: 'repeat(3, 1fr)'
          }}
          gap={PREMIUM_SPACING.lg}
        >
          {credentials.map(credential => (
            <GridItem key={credential.id}>
              <CredentialCard>
                <IconContainer>
                  {credential.icon}
                </IconContainer>
                
                <CredentialTitle>
                  {credential.titleKey 
                    ? t(credential.titleKey, credential.defaultTitle) 
                    : credential.defaultTitle
                  }
                </CredentialTitle>
                <CredentialDescription>
                  {credential.descriptionKey 
                    ? t(credential.descriptionKey, credential.defaultDescription) 
                    : credential.defaultDescription
                  }
                </CredentialDescription>
                
                <RegistrationNumber>
                  <RegistrationIcon />
                  {credential.registrationNumber}
                </RegistrationNumber>
              </CredentialCard>
            </GridItem>
          ))}
        </Grid>
        
        <DisclaimerText>
          {disclaimer || t('footer.fcaDisclaimer', "Recovery Office Ltd is authorized and regulated by the Financial Conduct Authority in respect of regulated recovery activities.")}
        </DisclaimerText>
      </Container>
    </PanelSection>
  );
};

export default RegulatoryPanel; 