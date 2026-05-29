// Domain-aware config — detects .co.uk vs .com at runtime so the same
// React build can be deployed to either domain without code changes.
// Each domain's public/index.html already carries separate canonical/schema/OG signals.

const isUK = typeof window !== 'undefined' && window.location.hostname.endsWith('.co.uk');

export const domain = {
  isUK,
  supportEmail: isUK ? 'support@smartmakerhub.co.uk' : 'support@smartmakerhub.com',
  baseUrl: isUK ? 'https://smartmakerhub.co.uk' : 'https://smartmakerhub.com',
  siteName: isUK ? 'SmartMaker Hub UK' : 'SmartMaker Hub',
  termsUrl: isUK ? 'smartmakerhub.co.uk' : 'smartmakerhub.com',
};
