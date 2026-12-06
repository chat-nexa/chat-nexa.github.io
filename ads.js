/* Optional monetization slots for Nexa. No ad network is enabled by default. */
(function () {
  'use strict';
  var banner = document.getElementById('adBanner');
  var content = document.getElementById('adContent');
  if (!banner || !content) return;

  if (!window.NEXA_ADS_ENABLED) {
    banner.style.display = 'none';
    return;
  }
  banner.style.display = 'block';

  if (window.NEXA_AD_CUSTOM_HTML) {
    content.innerHTML = window.NEXA_AD_CUSTOM_HTML;
    return;
  }

  var client = window.NEXA_ADSENSE_ID || '';
  var slot = window.NEXA_AD_SLOT || '';
  if (!client || !slot) {
    content.textContent = 'Рекламный слот: укажите NEXA_ADSENSE_ID и NEXA_AD_SLOT или NEXA_AD_CUSTOM_HTML';
    return;
  }

  if (!document.querySelector('script[data-nexa-adsense]')) {
    var s = document.createElement('script');
    s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + encodeURIComponent(client);
    s.async = true;
    s.crossOrigin = 'anonymous';
    s.setAttribute('data-nexa-adsense', '1');
    document.head.appendChild(s);
  }
  var ins = document.createElement('ins');
  ins.className = 'adsbygoogle';
  ins.style.display = 'block';
  ins.style.width = '100%';
  ins.style.height = '60px';
  ins.setAttribute('data-ad-client', client);
  ins.setAttribute('data-ad-slot', slot);
  ins.setAttribute('data-ad-format', 'auto');
  ins.setAttribute('data-full-width-responsive', 'true');
  content.innerHTML = '';
  content.appendChild(ins);
  try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (e) {}
})();
