// Optional public runtime config. No secrets here.
// Fill Client ID from Yandex OAuth. Do not put Yandex secrets in this file.
window.NEXA_YANDEX_CLIENT_ID = '';
window.NEXA_GOOGLE_CLIENT_ID = '';
window.NEXA_ALLOW_LOCAL_FALLBACK = true; /* production: false */
window.NEXA_API_BASE = ''; /* e.g. http://localhost:8000 for GitHub Pages + local backend */

// Monetization: disable until a publisher account and ID are configured.
window.NEXA_ADS_ENABLED = false; /* Yandex Autoplacement is installed directly in index.html */
window.NEXA_AD_NETWORK = 'yandex'; // yandex | adsense | custom
window.NEXA_ADSENSE_ID = '';   // ca-pub-...
window.NEXA_AD_SLOT = '';      // AdSense ad slot ID
window.NEXA_YANDEX_RTB_BLOCK_ID = ''; // Yandex Advertising Network block ID, e.g. R-A-...
window.NEXA_AD_CUSTOM_HTML = ''; /* own affiliate/banner HTML, no secrets */
