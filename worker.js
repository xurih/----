/**
 * Serve static assets, and rewrite HTML for ?lang=zh so crawlers
 * receive Chinese content (SEO for 汐日攝影 and zh-TW pages).
 */
import dict from './seo/dict.json';

const SITE = 'https://xupics.com';

function normalizeLang(lang) {
  if (!lang) return null;
  lang = String(lang).toLowerCase();
  if (lang.indexOf('zh') === 0) return 'zh';
  if (lang.indexOf('en') === 0) return 'en';
  return null;
}

function alternateUrls(pathname) {
  let path = pathname || '/';
  if (path.endsWith('/index.html')) path = '/';
  path = path.replace(/\.html$/, '');
  if (path === '') path = '/';
  const bare = SITE + (path === '/' ? '/' : path);
  const join = bare.includes('?') ? '&' : '?';
  return {
    en: bare + join + 'lang=en',
    zh: bare + join + 'lang=zh',
    bare,
  };
}

function t(lang, key) {
  const table = dict[lang] || dict.en;
  if (Object.prototype.hasOwnProperty.call(table, key)) return table[key];
  if (dict.en[key] != null) return dict.en[key];
  if (dict.zh[key] != null) return dict.zh[key];
  return null;
}

class HtmlLangHandler {
  constructor(lang) {
    this.lang = lang;
  }
  element(element) {
    element.setAttribute('lang', this.lang === 'zh' ? 'zh-TW' : 'en');
    element.setAttribute('data-lang', this.lang);
  }
}

class TextI18nHandler {
  constructor(lang) {
    this.lang = lang;
  }
  element(element) {
    const key = element.getAttribute('data-i18n');
    if (!key) return;
    const val = t(this.lang, key);
    if (val != null) element.setInnerContent(val, { html: false });
  }
}

class HtmlI18nHandler {
  constructor(lang) {
    this.lang = lang;
  }
  element(element) {
    const key = element.getAttribute('data-i18n-html');
    if (!key) return;
    const val = t(this.lang, key);
    if (val != null) element.setInnerContent(val, { html: true });
  }
}

class TitleHandler {
  constructor(lang) {
    this.lang = lang;
  }
  element(element) {
    const key = element.getAttribute('data-i18n-title') || 'meta.title';
    const val = t(this.lang, key);
    if (val != null) element.setInnerContent(val, { html: false });
  }
}

class MetaHandler {
  constructor(lang) {
    this.lang = lang;
  }
  element(element) {
    const name = element.getAttribute('name') || '';
    const prop = element.getAttribute('property') || '';
    if (name === 'description') {
      const val = t(this.lang, 'meta.description');
      if (val != null) element.setAttribute('content', val);
      return;
    }
    const title = t(this.lang, 'meta.title');
    const desc = t(this.lang, 'meta.description');
    if (prop === 'og:title' && title) element.setAttribute('content', title);
    if (prop === 'og:description' && desc) element.setAttribute('content', desc);
    if (prop === 'og:site_name') {
      element.setAttribute(
        'content',
        this.lang === 'zh' ? '汐日攝影 XUPICS PHOTOGRAPHY' : 'XUPICS PHOTOGRAPHY | 汐日攝影'
      );
    }
    if (prop === 'og:locale') {
      element.setAttribute('content', this.lang === 'zh' ? 'zh_TW' : 'en_US');
    }
    if (name === 'twitter:title' && title) element.setAttribute('content', title);
    if (name === 'twitter:description' && desc) element.setAttribute('content', desc);
  }
}

class CanonicalHandler {
  constructor(lang, pathname) {
    this.lang = lang;
    this.alts = alternateUrls(pathname);
  }
  element(element) {
    const rel = (element.getAttribute('rel') || '').toLowerCase();
    if (rel !== 'canonical') return;
    const href =
      this.lang === 'zh' ? this.alts.zh : this.lang === 'en' ? this.alts.en : this.alts.bare;
    element.setAttribute('href', href);
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const langParam = normalizeLang(url.searchParams.get('lang'));
    const response = await env.ASSETS.fetch(request);

    if (response.status >= 300 && response.status < 400) {
      return response;
    }

    const contentType = response.headers.get('content-type') || '';
    if (!contentType.includes('text/html')) {
      return response;
    }

    const lang = langParam || 'en';
    return new HTMLRewriter()
      .on('html', new HtmlLangHandler(lang))
      .on('title', new TitleHandler(lang))
      .on('meta', new MetaHandler(lang))
      .on('link', new CanonicalHandler(lang, url.pathname))
      .on('[data-i18n]', new TextI18nHandler(lang))
      .on('[data-i18n-html]', new HtmlI18nHandler(lang))
      .transform(response);
  },
};
