/**
 * Language-Aware Currency Formatting for Recovery Office
 * Automatically formats currency based on user's language preference
 * German users see EUR, UK users see GBP
 */

/**
 * Format currency based on current language (i18n context)
 * @param amount - The amount to format
 * @param language - Language code ('de' for German, 'en' for English)
 * @param options - Additional formatting options
 */
export const formatCurrencyByLanguage = (
  amount: number,
  language: string,
  options: {
    minimumFractionDigits?: number;
    maximumFractionDigits?: number;
    showDecimals?: boolean;
  } = {}
): string => {
  const isGerman = language === 'de';
  
  // German market pricing conversion (approximate EUR equivalent)
  // Professional services pricing adjusted for German market
  const convertedAmount = isGerman ? Math.round(amount * 0.85) : amount; // Rough GBP to EUR conversion
  
  const formatOptions = {
    style: 'currency' as const,
    currency: isGerman ? 'EUR' : 'GBP',
    minimumFractionDigits: options.showDecimals ? 2 : 0,
    maximumFractionDigits: options.showDecimals ? 2 : 0,
    ...options
  };
  
  const locale = isGerman ? 'de-DE' : 'en-GB';
  
  return new Intl.NumberFormat(locale, formatOptions).format(convertedAmount);
};

/**
 * Professional service pricing for German market
 * Optimized pricing structure for DACH region
 */
export const GERMAN_SERVICE_PRICING = {
  'Cryptocurrency Recovery': 850,
  'Financial Scam Recovery': 450,  
  'Investment Fraud Recovery': 650,
  'Regulatory Complaint Assistance': 350,
  'Initial Consultation': 0,
  'Financial Investigation': 600,
  // Insurance amounts
  'Professional Indemnity': 12750000, // ~€12.75M equivalent
  'Total Recovered': 637500000, // ~€637.5M+ equivalent
} as const;

/**
 * Get service price based on language
 */
export const getServicePrice = (serviceName: string, language: string): string => {
  const isGerman = language === 'de';
  
  if (isGerman && serviceName in GERMAN_SERVICE_PRICING) {
    const price = GERMAN_SERVICE_PRICING[serviceName as keyof typeof GERMAN_SERVICE_PRICING];
    return formatCurrencyByLanguage(price, language);
  }
  
  // Default UK pricing for non-German users
  const ukPricing: { [key: string]: number } = {
    'Cryptocurrency Recovery': 1000,
    'Financial Scam Recovery': 500,
    'Investment Fraud Recovery': 750,
    'Regulatory Complaint Assistance': 400,
    'Initial Consultation': 0,
    'Financial Investigation': 700,
  };
  
  const price = ukPricing[serviceName] || 650;
  return formatCurrencyByLanguage(price, language);
};

/**
 * Format large insurance/recovery amounts with proper scaling
 */
export const formatLargeAmount = (amount: number, language: string): string => {
  const isGerman = language === 'de';
  const convertedAmount = isGerman ? Math.round(amount * 0.85) : amount;
  
  // Format large amounts with appropriate scaling
  if (convertedAmount >= 1000000) {
    const millions = convertedAmount / 1000000;
    const formatted = formatCurrencyByLanguage(millions, language, { 
      minimumFractionDigits: millions >= 100 ? 0 : 1,
      maximumFractionDigits: 1 
    });
    return isGerman ? `${formatted} Millionen` : `${formatted}M`;
  }
  
  if (convertedAmount >= 1000) {
    const thousands = convertedAmount / 1000;
    const formatted = formatCurrencyByLanguage(thousands, language, { 
      minimumFractionDigits: 0,
      maximumFractionDigits: 0 
    });
    return isGerman ? `${formatted}k` : `${formatted}k`;
  }
  
  return formatCurrencyByLanguage(convertedAmount, language);
};

/**
 * Get loss amount range options for contact forms
 */
export const getLossAmountOptions = (language: string) => {
  const isGerman = language === 'de';
  
  if (isGerman) {
    return [
      { value: 'under10k', label: 'Unter €10.000' },
      { value: '10k-50k', label: '€10.000 - €50.000' },
      { value: '50k-100k', label: '€50.000 - €100.000' },
      { value: '100k-500k', label: '€100.000 - €500.000' },
      { value: 'over500k', label: 'Über €500.000' },
    ];
  }
  
  return [
    { value: 'under10k', label: 'Under £10,000' },
    { value: '10k-50k', label: '£10,000 - £50,000' },
    { value: '50k-100k', label: '£50,000 - £100,000' },
    { value: '100k-500k', label: '£100,000 - £500,000' },
    { value: 'over500k', label: 'Over £500,000' },
  ];
};
