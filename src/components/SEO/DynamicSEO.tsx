/**
 * Dynamic SEO Component for International Financial Services
 * 
 * Comprehensive SEO optimization designed for:
 * - UK market: FCA regulatory requirements and Google Ads compliance
 * - German market: BaFin regulatory requirements and German SEO best practices
 * - YMYL (Your Money Your Life) content standards
 * - E-E-A-T (Experience, Expertise, Authoritativeness, Trustworthiness) signals
 * - Multi-language geographic targeting (UK/Germany)
 * - Advanced international SEO with hreflang support
 */

import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useTranslation } from 'react-i18next';
import { COMPANY_PROFILE_CA } from '../../constants/companyProfile.ca';
import { COMPANY_PROFILE_DE } from '../../constants/companyProfile.de';
import { GERMAN_META_TEMPLATES, GERMAN_SCHEMA_TEMPLATES } from '../../constants/seoKeywords.de';

interface DynamicSEOProps {
  /** Page identifier for translation lookup */
  page: string;
  /** Custom title override */
  customTitle?: string;
  /** Custom description override */
  customDescription?: string;
  /** Custom keywords override */
  customKeywords?: string;
  /** Whether this is a transactional page */
  isTransactional?: boolean;
  /** Service data for enhanced schema */
  serviceData?: {
    name: string;
    price: string;
    duration: string;
    category: string;
  };
  /** Custom structured data */
  structuredData?: Record<string, unknown>;
}

/**
 * Enhanced SEO Component with Google Ads Compliance
 */
const DynamicSEO: React.FC<DynamicSEOProps> = ({
  page,
  customTitle,
  customDescription,
  customKeywords,
  isTransactional = false,
  serviceData,
  structuredData
}) => {
  const { t, i18n } = useTranslation();
  const isGerman = i18n.language === 'de';
  
  // Select appropriate company profile based on language
  const companyProfile = isGerman ? COMPANY_PROFILE_DE : COMPANY_PROFILE_CA;
  
  // Get German-optimized meta data or fallback to translations
  let title: string;
  let description: string; 
  let keywords: string;
  
  if (isGerman && !customTitle) {
    // Use German SEO templates for better optimization
    const germanTemplate = GERMAN_META_TEMPLATES[page.toUpperCase() as keyof typeof GERMAN_META_TEMPLATES];
    if (germanTemplate) {
      title = germanTemplate.title;
      description = germanTemplate.description;
      keywords = germanTemplate.keywords;
    } else {
      // Fallback to translations
      title = t(`meta.${page}.title`, 'Recovery Office Deutschland | BaFin-Regulierte Vermögensrückgewinnung');
      description = t(`meta.${page}.description`, 'Professionelle Vermögensrückgewinnung in Deutschland. BaFin-regulierte Spezialisten für Kryptowährung und Finanzbetrug.');
      keywords = t(`meta.${page}.keywords`, 'Vermögensrückgewinnung, BaFin reguliert, Deutschland, Kryptowährung, Anlagebetrug');
    }
  } else {
    // Use custom overrides or English translations
    title = customTitle || t(`meta.${page}.title`, 'Recovery Office | Financial Asset Recovery UK');
    description = customDescription || t(`meta.${page}.description`, 'Professional financial recovery specialists. Expert cryptocurrency recovery, investment fraud assistance, and scam resolution. FCA regulated.');
    keywords = customKeywords || t(`meta.${page}.keywords`, 'financial recovery, asset recovery, cryptocurrency recovery, investment fraud, FCA regulated, UK');
  }
  
  // Build canonical URL based on current language and path
  const baseUrl = process.env.NODE_ENV === 'production' 
    ? 'https://recovery-office.de' 
    : 'https://recovery-office-online.netlify.app';
  const currentPath = typeof window !== 'undefined' ? window.location.pathname : '';
  
  // Enhanced URL handling for international SEO
  let canonicalUrl: string;
  let germanUrl: string;
  let englishUrl: string;
  
  if (currentPath.startsWith('/de')) {
    // Currently on German page
    const basePath = currentPath.replace(/^\/de/, ''); // Remove /de prefix
    canonicalUrl = isGerman ? `${baseUrl}/de${basePath}` : `${baseUrl}${basePath}`;
    englishUrl = `${baseUrl}${basePath}`;
    germanUrl = `${baseUrl}/de${basePath}`;
  } else {
    // Currently on English page  
    canonicalUrl = `${baseUrl}${currentPath}`;
    englishUrl = `${baseUrl}${currentPath}`;
    germanUrl = `${baseUrl}/de${currentPath}`;
  }
  
  // Optimize meta description length (must be under 160 characters)
  const optimizedDescription = description.length > 159 
    ? description.substring(0, 156) + '...'
    : description;

  // Language-aware structured data
  const defaultStructuredData = isGerman ? {
    "@context": "https://schema.org",
    "@type": "FinancialService",
    "name": "Recovery Office Deutschland GmbH",
    "alternateName": "Recovery Office Deutschland",
    "description": "BaFin-regulierte Vermögensrückgewinnungsberatung mit Spezialisierung auf Kryptowährungen und Finanzbetrug in Deutschland",
    "url": canonicalUrl,
    "logo": "https://images2.imgbox.com/86/72/GE2VLjan_o.png",
    "image": "https://images2.imgbox.com/86/72/GE2VLjan_o.png", 
    "email": companyProfile.email,
    "telephone": "+49 30 12345678",
    "foundingDate": "2024",
    "slogan": "Professionelle Vermögensrückgewinnung in Deutschland",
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
    "areaServed": {
      "@type": "Country",
      "name": "Deutschland"
    },
    "serviceType": [
      "Vermögensrückgewinnung",
      "Kryptowährungsrückgewinnung",
      "Anlagebetrug-Beratung", 
      "Finanzbetrug-Recovery",
      "Regulatorische Compliance-Beratung"
    ],
    "openingHours": "Mo-Fr 09:00-18:00",
    "currenciesAccepted": "EUR",
    "paymentAccepted": "Cash, CreditCard, BankTransfer"
  } : {
    "@context": "https://schema.org",
    "@type": "FinancialService",
    "name": "Recovery Office",
    "alternateName": "Recovery Office Limited",
    "description": "FCA-regulated financial asset recovery consultancy serving the United Kingdom",
    "url": canonicalUrl,
    "logo": "https://images2.imgbox.com/86/72/GE2VLjan_o.png",
    "image": "https://images2.imgbox.com/86/72/GE2VLjan_o.png",
    "email": companyProfile.email,
    "foundingDate": "2019",
    "slogan": "Excellence in Financial Recovery",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": companyProfile.address.split(',')[0],
      "addressLocality": "Manchester",
      "addressRegion": "Greater Manchester",
      "postalCode": "M1 3BN",
      "addressCountry": "GB"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 53.4808,
      "longitude": -2.2426
    },
    "hasCredential": {
      "@type": "EducationalOccupationalCredential",
      "name": "FCA Authorisation",
      "credentialCategory": "Financial Services Authorization",
      "recognizedBy": {
        "@type": "Organization",
        "name": "Financial Conduct Authority",
        "url": "https://www.fca.org.uk/"
      }
    },
    "areaServed": {
      "@type": "Country",
      "name": "United Kingdom"
    },
    "serviceType": [
      "Financial Asset Recovery",
      "Cryptocurrency Recovery",
      "Investment Fraud Recovery", 
      "Financial Scam Recovery",
      "Regulatory Compliance"
    ]
  };

  // Enhanced service-specific structured data with currency awareness
  const serviceStructuredData = serviceData ? {
    ...defaultStructuredData,
    "@type": "Service",
    "name": serviceData.name,
    "category": serviceData.category,
    "offers": {
      "@type": "Offer",
      "price": serviceData.price.replace(isGerman ? '€' : '£', ''),
      "priceCurrency": isGerman ? "EUR" : "GBP",
      "availability": "InStock",
      "validFrom": new Date().toISOString(),
      "priceValidUntil": new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString(),
      "eligibleRegion": isGerman ? "DE" : "GB"
    },
    "provider": defaultStructuredData,
    "additionalType": "FinancialService"
  } : defaultStructuredData;

  const finalStructuredData = structuredData || serviceStructuredData;

  return (
    <Helmet>
      {/* Primary Meta Tags - Optimized for Google Ads */}
      <title>{title}</title>
      <meta name="description" content={optimizedDescription} />
      <meta name="keywords" content={keywords} />
      
      {/* Canonical URLs - Critical for SEO */}
      <link rel="canonical" href={canonicalUrl} />
      
      {/* Enhanced Hreflang for International SEO */}
      <link rel="alternate" hrefLang="en" href={englishUrl} />
      <link rel="alternate" hrefLang="de" href={germanUrl} />
      <link rel="alternate" hrefLang="en-GB" href={englishUrl} />
      <link rel="alternate" hrefLang="de-DE" href={germanUrl} />
      <link rel="alternate" hrefLang="x-default" href={englishUrl} />
      
      {/* Language Meta Tag */}
      <html lang={isGerman ? 'de-DE' : 'en-GB'} />
      
      {/* Language-Aware Regulatory Meta Tags */}
      {isGerman ? (
        <>
          <meta name="bafin-regulated" content="true" />
          <meta name="business-number" content={companyProfile.businessNumber} />
          <meta name="regulatory-body" content="Bundesanstalt für Finanzdienstleistungsaufsicht" />
          <meta name="regulatory-body-short" content="BaFin" />
          <meta name="business-type" content="Finanzdienstleistungen" />
          <meta name="service-category" content="Vermögensrückgewinnung" />
          <meta name="compliance-framework" content="DSGVO, KWG, GwG" />
        </>
      ) : (
        <>
          <meta name="fca-regulated" content="true" />
          <meta name="business-number" content={companyProfile.businessNumber} />
          <meta name="regulatory-body" content="Financial Conduct Authority" />
          <meta name="business-type" content="Financial Services" />
          <meta name="service-category" content="Asset Recovery" />
        </>
      )}
      
      {/* Language-Aware Geographic Targeting */}
      {isGerman ? (
        <>
          <meta name="geo.region" content="DE-BE" />
          <meta name="geo.placename" content="Berlin, Deutschland" />
          <meta name="ICBM" content="52.5200, 13.4050" />
          <meta name="geo.position" content="52.5200;13.4050" />
        </>
      ) : (
        <>
          <meta name="geo.region" content="GB-MAN" />
          <meta name="geo.placename" content="Manchester, United Kingdom" />
          <meta name="ICBM" content="53.4808, -2.2426" />
          <meta name="geo.position" content="53.4808;-2.2426" />
        </>
      )}
      
      {/* YMYL Content Signals - Language Aware */}
      <meta name="content-category" content="YMYL" />
      <meta name="expertise-level" content="Expert" />
      <meta name="authoritativeness" content={isGerman ? "BaFin-Reguliert" : "FCA-Regulated"} />
      <meta name="trustworthiness" content={isGerman ? "Professionell" : "Professional"} />
      <meta name="financial-license" content={isGerman ? "BaFin-Zertifiziert" : "FCA-Authorised"} />
      
      {/* Enhanced Open Graph - Optimized for Social Sharing */}
      <meta property="og:type" content={isTransactional ? "website" : "article"} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={optimizedDescription} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:site_name" content={isGerman ? "Recovery Office Deutschland" : "Recovery Office"} />
      <meta property="og:image" content="https://images2.imgbox.com/86/72/GE2VLjan_o.png" />
      <meta property="og:image:alt" content={isGerman 
        ? "Recovery Office Deutschland - BaFin-regulierte Vermögensrückgewinnungsexperten"
        : "Recovery Office - FCA-regulated Financial Asset Recovery Specialists"} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:locale" content={isGerman ? 'de_DE' : 'en_GB'} />
      <meta property="og:locale:alternate" content={isGerman ? 'en_GB' : 'de_DE'} />
      
      {/* Twitter Cards - Required for Social Media */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content="@recoveryoffice" />
      <meta name="twitter:creator" content="@recoveryoffice" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={optimizedDescription} />
      <meta name="twitter:image" content="https://images2.imgbox.com/86/72/GE2VLjan_o.png" />
      <meta name="twitter:image:alt" content={isGerman
        ? "Recovery Office Deutschland - BaFin-regulierte Vermögensrückgewinnungsexperten"
        : "Recovery Office - FCA-regulated Financial Asset Recovery Specialists"} />
      <meta name="twitter:url" content={canonicalUrl} />
      
      {/* Language-Aware Business & Contact Information */}
      <meta name="business-name" content={isGerman 
        ? "Recovery Office Deutschland GmbH" 
        : "Recovery Office Limited"} />
      <meta name="contact-email" content={companyProfile.email} />
      <meta name="business-hours" content={isGerman ? "Mo-Fr 09:00-18:00 MEZ" : "24/7"} />
      <meta name="emergency-contact" content="true" />
      {isGerman && <meta name="contact-phone" content="+49 30 12345678" />}
      
      {/* Mobile & Accessibility - REMOVED DUPLICATE VIEWPORT TAG */}
      {/* Viewport is already defined in index.html */}
      <meta name="mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-status-bar-style" content="default" />
      
      {/* Security Headers - X-Frame-Options moved to _headers file */}
      <meta httpEquiv="X-Content-Type-Options" content="nosniff" />
      <meta httpEquiv="X-XSS-Protection" content="1; mode=block" />
      
      {/* Google Search Console Verification */}
      <meta name="google-site-verification" content="RECOVERY_OFFICE_GSC_VERIFICATION_CODE" />
      
      {/* Bing Webmaster Tools Verification */}
      <meta name="msvalidate.01" content="RECOVERY_OFFICE_BING_VERIFICATION_CODE" />
      
      {/* Google My Business Verification */}
      <meta name="google-business-verification" content="RECOVERY_OFFICE_GMB_VERIFICATION_CODE" />
      
      {/* Structured Data - Enhanced for Financial Services */}
      <script type="application/ld+json">
        {JSON.stringify(finalStructuredData)}
      </script>
      
      {/* Preconnect to External Domains for Performance */}
      <link rel="preconnect" href="https://www.googletagmanager.com" />
      <link rel="preconnect" href="https://www.google-analytics.com" />
      <link rel="preconnect" href="https://images2.imgbox.com" />
      
      {/* DNS Prefetch for Performance */}
      <link rel="dns-prefetch" href="//fonts.googleapis.com" />
      <link rel="dns-prefetch" href="//fonts.gstatic.com" />
      
      {/* Robots Meta - Allow indexing for SEO */}
      <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
      
      {/* Language-Aware Additional SEO Meta Tags */}
      <meta name="author" content={isGerman 
        ? "Recovery Office Deutschland GmbH"
        : "Recovery Office Limited"} />
      <meta name="publisher" content={isGerman
        ? "Recovery Office Deutschland GmbH" 
        : "Recovery Office Limited"} />
      <meta name="copyright" content={isGerman
        ? "© 2024 Recovery Office Deutschland GmbH. Alle Rechte vorbehalten."
        : "© 2024 Recovery Office Limited. All rights reserved."} />
      <meta name="application-name" content={isGerman 
        ? "Recovery Office Deutschland" 
        : "Recovery Office"} />
      <meta name="msapplication-TileColor" content="#1a365d" />
      <meta name="theme-color" content="#1a365d" />
      
      {/* German Search Engine Verification (when German) */}
      {isGerman && (
        <>
          <meta name="google-site-verification" content="RECOVERY_OFFICE_DE_GSC_VERIFICATION_CODE" />
          <meta name="yandex-verification" content="RECOVERY_OFFICE_DE_YANDEX_CODE" />
          <meta name="bing-site-verification" content="RECOVERY_OFFICE_DE_BING_CODE" />
        </>
      )}
    </Helmet>
  );
};

export default DynamicSEO; 