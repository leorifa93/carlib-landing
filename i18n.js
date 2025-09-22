class I18n {
  constructor() {
    this.currentLanguage = this.getStoredLanguage() || 'de';
    this.translations = {};
    this.loadTranslations();
  }

  getStoredLanguage() { return localStorage.getItem('carlib-lang'); }
  storeLanguage(lang) { localStorage.setItem('carlib-lang', lang); }

  async loadTranslations() {
    try {
      const res = await fetch(`translations/${this.currentLanguage}.json`);
      this.translations = await res.json();
      this.apply();
    } catch (_) {
      if (this.currentLanguage !== 'de') { this.currentLanguage = 'de'; this.loadTranslations(); }
    }
  }

  t(path) {
    return path.split('.').reduce((acc, k) => (acc && acc[k] != null ? acc[k] : null), this.translations);
  }

  apply() {
    document.documentElement.lang = this.currentLanguage;
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(el => { const key = el.getAttribute('data-i18n'); const v = this.t(key); if (v) el.textContent = v; });
  }

  async change(lang) { if (lang === this.currentLanguage) return; this.currentLanguage = lang; this.storeLanguage(lang); await this.loadTranslations(); }
}

window.i18n = new I18n();

function changeLanguage(lang){ window.i18n.change(lang); }

