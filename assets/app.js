(function () {
  var root = document.documentElement;
  var dicts = window.ARES_I18N || {};
  var select = document.getElementById('lang-select');
  var metaDesc = document.getElementById('meta-desc');
  var STORAGE_KEY = 'ares-presentation-lang-v2';
  var DEFAULT_LANG = 'en';

  function apply(lang, remember) {
    if (!dicts[lang]) lang = DEFAULT_LANG;
    var dict = dicts[lang] || {};
    root.setAttribute('data-lang', lang);
    root.setAttribute('lang', lang);
    root.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    if (dict.title) document.title = dict.title;
    if (metaDesc && dict.desc) metaDesc.setAttribute('content', dict.desc);

    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute('data-i18n');
      if (dict[key] != null) nodes[i].textContent = dict[key];
    }
    var htmlNodes = document.querySelectorAll('[data-i18n-html]');
    for (var j = 0; j < htmlNodes.length; j++) {
      var hkey = htmlNodes[j].getAttribute('data-i18n-html');
      if (dict[hkey] != null) htmlNodes[j].innerHTML = dict[hkey];
    }
    if (select) {
      select.value = lang;
      select.setAttribute('aria-label', dict['ui.langLabel'] || 'Language');
    }
    if (remember) {
      try { window.localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
    }
  }

  if (select) {
    select.addEventListener('change', function () {
      apply(select.value, true);
    });
  }

  var query = new URLSearchParams(window.location.search).get('lang');
  var stored = null;
  try { stored = window.localStorage.getItem(STORAGE_KEY); } catch (e) {}

  if (query && dicts[query]) {
    apply(query, false);
  } else if (stored && dicts[stored]) {
    apply(stored, false);
  } else {
    apply(DEFAULT_LANG, false);
  }
})();
