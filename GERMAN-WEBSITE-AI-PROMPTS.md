# 🤖 AI IMPLEMENTATION PROMPTS
## German Website Transformation - Phase-by-Phase Instructions

---

## **PROMPT TEMPLATE FOR AI AGENT**

```
Context: You are working on Recovery Office, a premium UK financial asset recovery consultancy website. 
The goal is to transform this into a German market-ready website targeting German legislation, laws, and professional structures for the DACH market.

Current Status: Advanced German translation system already implemented (~80% complete). 
Critical production issues and German regulatory compliance requirements remain.

Rules:
- NEVER break existing functionality
- NEVER add console.log statements or debug code
- ALWAYS maintain TypeScript strict typing
- ALWAYS preserve premium branding and professional appearance
- ALWAYS ensure regulatory compliance (transitioning from FCA to BaFin)
```

---

## **PHASE 1: PRODUCTION CODE CLEANUP** 🧹

### **Prompt 1.1: Debug Code Removal**
```
TASK: Remove all debug console statements and clean production code

OBJECTIVE: 
- Remove ALL console.log, console.error, console.warn, console.debug statements
- Remove debugLogger usage (vlog, verror, vsuccess)
- Remove any alert(), confirm(), prompt() calls
- Remove debugger; statements
- Remove debug styling (position: fixed debug overlays)

FILES TO CLEAN:
src/pages/GoogleAds/GoogleAdsLanding.tsx
src/components/booking/ServiceSelection.tsx
src/pages/Contact/Contact.tsx
src/components/sections/premium/PremiumRegulatory.tsx
src/pages/Services/Services.tsx
src/pages/Booking/BookingPage.tsx
src/components/booking/steps/ServiceSelectionStep.tsx
src/components/booking/steps/BookingConfirmationStep.tsx
src/pages/Auth/LoginPage.tsx
src/components/auth/ProtectedRoute.tsx

VERIFICATION:
1. Run `npm run build` - must complete successfully
2. Search codebase for any remaining console statements
3. Test all functionality still works after cleanup

CRITICAL: Maintain all existing functionality while removing debug code.
```

### **Prompt 1.2: TypeScript Error Resolution**
```
TASK: Fix all TypeScript errors for production-ready codebase

PRIORITY ERRORS TO FIX:
1. src/design-system/components/animation/Sequence.tsx:193 - Replace 'any' type
2. src/design-system/components/button/PremiumButton.tsx:123 - Replace 'any' type  
3. src/design-system/theme/theme.ts - Multiple 'any' types need proper interfaces
4. src/pages/Booking/BookingPage.tsx - Fix conditional React hooks usage
5. Remove all unused imports and variables

APPROACH:
- Replace 'any' with proper TypeScript interfaces
- Fix React hooks rule violations
- Remove unused imports systematically
- Ensure all component props have proper types

VERIFICATION:
1. Run `npm run type-check` - must pass with 0 errors
2. Run `npm run lint` - must pass with 0 warnings
3. Run `npm run build` - must complete successfully

CRITICAL: Do not break existing functionality while fixing types.
```

---

## **PHASE 2: GERMAN REGULATORY COMPLIANCE** 🏛️

### **Prompt 2.1: BaFin Regulatory Implementation**
```
TASK: Replace FCA compliance with German BaFin regulatory framework

OBJECTIVE:
- Update all regulatory badges to show BaFin certification
- Replace FCA references with BaFin equivalents
- Add German financial services authorization language
- Update compliance statements for German financial law

SPECIFIC CHANGES NEEDED:
1. Update regulatory badges in components/sections/premium/PremiumRegulatory.tsx
2. Replace "FCA Authorized" with "BaFin Reguliert"
3. Update registration numbers and references
4. Add German financial compliance disclaimers

GERMAN REGULATORY CONTENT:
{
  "regulatory": {
    "primary": "BaFin (Bundesanstalt für Finanzdienstleistungsaufsicht)",
    "registration": "BaFin-Registrierung: [NEEDS GERMAN REG NUMBER]",
    "compliance": "Vollständig konform mit deutschen Finanzdienstleistungsgesetzen",
    "authorization": "Autorisiert für Vermögensrückgewinnungsberatung in Deutschland",
    "disclaimer": "Risikohinweis: Vermögensrückgewinnung kann nicht garantiert werden."
  }
}

FILES TO UPDATE:
- public/locales/de/translation.json (regulatory section)
- src/components/sections/premium/PremiumRegulatory.tsx
- src/pages/About/About.tsx (regulatory credentials)
- Any component showing FCA badges/references

CRITICAL: Ensure all changes maintain professional appearance and legal accuracy.
```

### **Prompt 2.2: GDPR to DSGVO Compliance**
```
TASK: Update privacy and data protection language from UK GDPR to German DSGVO

OBJECTIVE:
- Replace all "UK GDPR" references with "DSGVO"
- Update privacy policy for German data protection laws
- Add German-specific data processing consent language
- Update cookie compliance for German regulations

SPECIFIC UPDATES:
1. Privacy Policy: Replace UK GDPR language with DSGVO equivalents
2. Cookie Policy: Update for German digital privacy requirements  
3. Consent Forms: Add German data subject rights
4. Contact Forms: Update data processing notifications

GERMAN DSGVO LANGUAGE:
{
  "privacy": {
    "title": "Datenschutzerklärung",
    "gdpr": "DSGVO (Datenschutz-Grundverordnung)",
    "rights": "Ihre Rechte nach der DSGVO",
    "processing": "Verarbeitung personenbezogener Daten",
    "consent": "Einwilligung zur Datenverarbeitung",
    "withdrawal": "Widerruf der Einwilligung",
    "contact": "Datenschutzbeauftragter: [EMAIL]"
  }
}

FILES TO UPDATE:
- src/pages/legal/PrivacyPolicy.tsx
- src/pages/legal/DataSecurity.tsx
- src/components/common/CookieConsent.tsx (if exists)
- public/locales/de/translation.json (privacy section)

CRITICAL: Ensure legal compliance with German data protection law.
```

---

## **PHASE 3: GERMAN MARKET LOCALIZATION** 🌍

### **Prompt 3.1: German Business Information Setup**
```
TASK: Localize business information for German market

OBJECTIVE:
- Add German office address and contact information
- Update phone numbers to German format (+49)
- Add German business hours (European timezone)
- Update all contact forms for German market

GERMAN BUSINESS SETUP:
{
  "contact": {
    "germany": {
      "company": "Recovery Office Deutschland GmbH",
      "address": "[NEEDS GERMAN BUSINESS ADDRESS]",
      "city": "[Berlin/Frankfurt/München]",
      "postalCode": "[GERMAN POSTAL CODE]",
      "phone": "+49 [GERMAN PHONE]",
      "emergency": "+49 [24H EMERGENCY]", 
      "email": "de@recovery-office.com",
      "businessHours": "Montag-Freitag: 09:00-18:00 MEZ",
      "timezone": "Europe/Berlin"
    }
  }
}

IMPLEMENTATION TASKS:
1. Update contact page with German office information
2. Add German phone number validation
3. Update business hours display for German timezone
4. Add German address formats to contact forms
5. Update footer with German contact information

FILES TO UPDATE:
- src/pages/Contact/Contact.tsx
- src/components/sections/FooterSection.tsx
- public/locales/de/translation.json (contact section)
- src/utils/germanValidation.ts (extend phone validation)

CRITICAL: Ensure all contact information is professionally formatted for German market.
```

### **Prompt 3.2: EUR Currency Implementation**
```
TASK: Complete currency localization for German market (GBP → EUR)

OBJECTIVE:
- Convert all pricing displays to EUR (€)
- Implement German number formatting (1.000.000,00 €)
- Update consultation fees to EUR equivalent
- Add German payment method references

CURRENCY CONVERSION LOGIC:
```typescript
const formatGermanCurrency = (amount: number): string => {
  return new Intl.NumberFormat('de-DE', {
    style: 'currency', 
    currency: 'EUR',
    minimumFractionDigits: 2
  }).format(amount);
};

// Example conversions (approximate):
// £750 consultation → €875 consultation
// £2,500 consultation → €2,925 consultation
// Success fees: 15-25% (same percentages)
```

IMPLEMENTATION AREAS:
1. Service pricing displays
2. Consultation booking fees
3. Success rate information
4. Payment method references
5. Invoice templates (future)

FILES TO UPDATE:
- src/utils/germanFormatting.ts (currency functions)
- src/components/booking/steps/ServiceSelectionStep.tsx
- src/components/sections/premium/PremiumServicesSection.tsx
- public/locales/de/translation.json (pricing section)

CRITICAL: Ensure accurate EUR conversions and proper German number formatting.
```

---

## **PHASE 4: GERMAN LEGAL FRAMEWORK** ⚖️

### **Prompt 4.1: German Legal Pages Creation**
```
TASK: Create legally compliant German legal pages

OBJECTIVE:
- Create comprehensive Impressum (mandatory German legal notice)
- Update Terms of Service for German contract law
- Create German-specific privacy policy (DSGVO compliant)
- Add German consumer protection notices

IMPRESSUM REQUIREMENTS (German Legal Notice):
```markdown
### IMPRESSUM (Mandatory)
**Company**: Recovery Office Deutschland GmbH
**Address**: [FULL GERMAN BUSINESS ADDRESS]
**Registration**: [GERMAN TRADE REGISTER NUMBER] 
**VAT ID**: [GERMAN VAT IDENTIFICATION NUMBER]
**Managing Director**: [RESPONSIBLE PERSON NAME]
**Contact**: +49 [PHONE] | de@recovery-office.com
**Professional Licensing**: [BaFin AUTHORIZATION NUMBER]
**Supervisory Authority**: BaFin, Graurheindorfer Str. 108, 53117 Bonn
**Dispute Resolution**: We participate in dispute resolution procedures before consumer arbitration board
```

LEGAL PAGES TO CREATE:
1. /impressum - German legal notice (mandatory)
2. /datenschutz - Privacy policy (DSGVO compliant)
3. /agb - Terms and conditions (German contract law)
4. /widerrufsrecht - Right of withdrawal (consumer protection)
5. /cookie-richtlinie - Cookie policy (German digital privacy)

FILES TO CREATE:
- src/pages/legal/Impressum.tsx
- src/pages/legal/GermanPrivacyPolicy.tsx  
- src/pages/legal/GermanTermsOfService.tsx
- src/pages/legal/WithdrawalPolicy.tsx
- public/locales/de/translation.json (legal section)

CRITICAL: Ensure full compliance with German commercial and consumer protection law.
```

### **Prompt 4.2: German Risk Disclosures**
```
TASK: Add mandatory German financial services risk warnings

OBJECTIVE:
- Add BaFin-required risk disclosures
- Include German consumer protection warnings
- Add mandatory cooling-off period notices
- Update success rate disclosures per German advertising law

GERMAN RISK WARNINGS:
{
  "riskDisclosures": {
    "general": "Risikohinweis: Die Rückgewinnung von Vermögenswerten kann nicht garantiert werden.",
    "coolingOff": "Widerrufsrecht: Sie haben das Recht, binnen vierzehn Tagen ohne Angabe von Gründen diesen Vertrag zu widerrufen.",
    "fees": "Gebührenhinweis: Erfolgsbasierte Gebühren fallen nur bei erfolgreicher Rückgewinnung an.",
    "regulation": "Regulierungshinweis: Wir sind von der BaFin für Vermögensrückgewinnungsberatung autorisiert.",
    "complaints": "Beschwerden können bei der BaFin unter www.bafin.de eingereicht werden.",
    "statistics": "Erfolgsraten basieren auf historischen Daten und garantieren keine zukünftigen Ergebnisse."
  }
}

IMPLEMENTATION LOCATIONS:
1. Service pages (prominent display)
2. Booking forms (before submission)
3. Consultation agreements
4. Footer disclaimers
5. Marketing materials

FILES TO UPDATE:
- src/components/common/RiskDisclaimer.tsx (create new)
- src/pages/Services/Services.tsx (add disclaimers)
- src/components/booking/BookingWizard.tsx (add to booking flow)
- public/locales/de/translation.json (risk section)

CRITICAL: Ensure compliance with German financial advertising regulations and consumer protection law.
```

---

## **PHASE 5: SEO OPTIMIZATION** 🚀

### **Prompt 5.1: German SEO Implementation**
```
TASK: Fix broken meta tags and implement German SEO strategy

CURRENT ISSUE: Meta tags showing "meta.home.title" instead of actual titles

OBJECTIVE:
- Fix broken meta tag system across all pages
- Implement German keyword optimization
- Add German structured data (JSON-LD)
- Create comprehensive German sitemap

GERMAN SEO STRATEGY:
Primary Keywords: "Vermögensrückgewinnung Deutschland"
Secondary Keywords: "Kryptowährung Betrug Hilfe", "Anlagebetrug Rückgewinnung"
Long-tail Keywords: "Finanzielle Rückgewinnung Beratung Deutschland"
Local Keywords: "Vermögensrückgewinnung Berlin", "Betrug Hilfe München"

META TAG FIXES:
1. Fix dynamic SEO component (src/components/SEO/DynamicSEO.tsx)
2. Update all page meta tags with proper German titles/descriptions
3. Add hreflang tags for language switching
4. Implement Open Graph tags for social sharing

STRUCTURED DATA TO ADD:
- Organization schema (German office)
- Service schema (financial recovery services)  
- Professional service schema
- Local business schema (German location)

FILES TO UPDATE:
- src/components/SEO/DynamicSEO.tsx (fix broken system)
- public/locales/de/translation.json (meta section)
- All page components (add proper SEO)
- public/sitemap.xml (German URL structure)

CRITICAL: Fix meta tag system immediately for professional appearance and SEO ranking.
```

---

## **PHASE 6: FINAL QUALITY ASSURANCE** 📚

### **Prompt 6.1: German Content Professional Review**
```
TASK: Professional review and refinement of German financial content

OBJECTIVE:
- Review all German translations for financial industry accuracy
- Ensure proper German financial terminology
- Verify regulatory compliance language
- Polish professional service descriptions

REVIEW AREAS:
1. Financial terminology accuracy
2. Legal compliance language
3. Professional service descriptions  
4. Technical cryptocurrency/blockchain terms
5. Regulatory and compliance terminology

QUALITY STANDARDS:
- Native German speaker level fluency
- Financial services industry expertise
- Understanding of BaFin regulations
- Professional business communication style
- Legal accuracy for German law

REVIEW CHECKLIST:
[ ] Hero section: Professional and compelling German
[ ] Service descriptions: Accurate financial terminology
[ ] Team credentials: Proper German qualifications
[ ] Legal pages: Compliant with German law
[ ] Contact information: Professional German formatting
[ ] Risk disclosures: BaFin-compliant language
[ ] Privacy policy: DSGVO-accurate terminology

FILES TO REVIEW:
- public/locales/de/translation.json (entire file)
- All German content across website
- Legal page translations
- Service description accuracy

CRITICAL: Ensure all German content meets professional financial services standards.
```

### **Prompt 6.2: End-to-End Testing & Validation**
```
TASK: Comprehensive testing of German website functionality

OBJECTIVE:
- Test complete German user journey
- Validate all forms work in German
- Ensure mobile responsiveness
- Verify booking flow completion
- Test language switching functionality

TESTING SCENARIOS:
1. **German User Journey**:
   - Visit homepage in German
   - Browse services in German  
   - Complete booking form in German
   - Receive German confirmation
   - Test contact forms in German

2. **Technical Testing**:
   - Language switching (EN ↔ DE)
   - Form validation in German
   - Error messages in German
   - Mobile responsiveness
   - Page loading performance

3. **Content Testing**:
   - All German text displays correctly
   - Currency shows EUR formatting
   - German business information accurate
   - Legal pages accessible and formatted
   - SEO meta tags working properly

VALIDATION CHECKLIST:
[ ] Homepage loads in German correctly
[ ] Service pages display German content
[ ] Booking form works end-to-end in German
[ ] Contact forms submit successfully
[ ] Language switcher functions properly
[ ] All German translations display
[ ] EUR currency formatting works
[ ] German date/time formatting correct
[ ] Mobile responsive design maintained
[ ] SEO meta tags show German content
[ ] Legal pages accessible and compliant

CRITICAL: Ensure flawless German user experience before launch.
```

---

## **DEPLOYMENT & LAUNCH PROMPTS** 🚀

### **Prompt 7.1: Production Deployment Preparation**
```
TASK: Prepare German website for production deployment

OBJECTIVE:
- Finalize production build configuration
- Set up German domain strategy
- Configure deployment pipeline
- Prepare launch monitoring

DEPLOYMENT OPTIONS:
1. **Option A**: recovery-office.de (German ccTLD) - RECOMMENDED
2. **Option B**: de.recovery-office.com (Subdomain)
3. **Option C**: recovery-office.com/de/ (Subfolder)

PRODUCTION CHECKLIST:
[ ] All console.log statements removed
[ ] All TypeScript errors fixed
[ ] German content complete and accurate
[ ] Legal compliance verified
[ ] SEO optimization implemented
[ ] Performance optimization complete
[ ] Security measures in place
[ ] Analytics configured for German market

BUILD VERIFICATION:
1. Run `npm run build` - must complete successfully
2. Run `npm run type-check` - must pass with 0 errors
3. Run `npm run lint` - must pass with 0 warnings
4. Test production build locally
5. Verify all German functionality works

CRITICAL: Ensure production build is completely clean and professional before deployment.
```

---

## **SUCCESS VERIFICATION CHECKLIST** ✅

### **Final Pre-Launch Verification**
```
COMPREHENSIVE CHECKLIST:

TECHNICAL QUALITY:
[ ] Zero console.log or debug statements in production code
[ ] Zero TypeScript errors in entire codebase  
[ ] Zero ESLint warnings or errors
[ ] Clean production build (npm run build succeeds)
[ ] All German translations working properly
[ ] Language switching functions perfectly

REGULATORY COMPLIANCE:
[ ] BaFin regulatory information displayed correctly
[ ] German legal pages (Impressum) complete and compliant
[ ] DSGVO privacy policy implemented
[ ] German risk disclosures added
[ ] German consumer protection notices included

MARKET LOCALIZATION:
[ ] German business information (address, phone) added
[ ] EUR currency formatting implemented
[ ] German date/time formatting working
[ ] German payment methods referenced
[ ] German business hours displayed

CONTENT QUALITY:
[ ] Professional German financial terminology throughout
[ ] Native German speaker quality content
[ ] Accurate BaFin regulatory language
[ ] Legal compliance verified by German lawyer
[ ] SEO-optimized German content

USER EXPERIENCE:
[ ] Complete German user journey tested
[ ] Mobile responsiveness maintained
[ ] Booking flow works end-to-end in German
[ ] Contact forms function properly
[ ] Error handling works in German

SEO & MARKETING:
[ ] Meta tags working properly (no more "meta.home.title")
[ ] German keywords optimized
[ ] German structured data implemented
[ ] Sitemap includes German URLs
[ ] German social media optimization

CRITICAL SUCCESS METRICS:
- Build success: 100%
- TypeScript errors: 0
- Console statements: 0
- German content coverage: 100%
- Regulatory compliance: 100%
- User experience rating: Excellent
```

---

**These prompts provide comprehensive guidance for transforming Recovery Office into a professional, compliant, and market-ready German financial services website.**
