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

  var network = (window.NEXA_AD_NETWORK || '').toLowerCase();
  if (network === 'yandex') {
    var blockId = window.NEXA_YANDEX_RTB_BLOCK_ID || '';
    if (!blockId) {
      content.textContent = 'Яндекс Реклама: укажите NEXA_YANDEX_RTB_BLOCK_ID (R-A-...)';
      return;
    }
    var boxId = 'yandex_rtb_' + blockId.replace(/[^A-Za-z0-9_-]/g, '_');
    var box = document.createElement('div');
    box.id = boxId;
    content.appendChild(box);
    if (!document.querySelector('script[data-nexa-yandex-ads]')) {
      var ys = document.createElement('script');
      ys.src = 'https://yastatic.net/pcode/advert/loader.js';
      ys.async = true;
      ys.setAttribute('data-nexa-yandex-ads', '1');
      document.head.appendChild(ys);
    }
    window.YaAdvRtb = window.YaAdvRtb || function () { (window.YaAdvRtb.q = window.YaAdvRtb.q || []).push(arguments); };
    window.YaAdvRtb.Render(boxId, { blockId: blockId });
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
