import {
  browserPrefersNorwegian,
  langFromUrl,
  localizePath,
  pagePath,
} from './language';

describe('language helpers', () => {
  it('reads the language from the URL', () => {
    expect(langFromUrl('/')).toBe('no');
    expect(langFromUrl('/about')).toBe('no');
    expect(langFromUrl('/en')).toBe('en');
    expect(langFromUrl('/en/about?x=1')).toBe('en');
    // Only a whole "en" segment counts
    expect(langFromUrl('/entrance')).toBe('no');
  });

  it('strips the language prefix from the page path', () => {
    expect(pagePath('/')).toBe('/');
    expect(pagePath('/about/')).toBe('/about');
    expect(pagePath('/en')).toBe('/');
    expect(pagePath('/en/')).toBe('/');
    expect(pagePath('/en/prices#top')).toBe('/prices');
  });

  it('builds the URL of a page in a language', () => {
    expect(localizePath('/', 'no')).toBe('/');
    expect(localizePath('/', 'en')).toBe('/en');
    expect(localizePath('/order', 'en')).toBe('/en/order');
    expect(localizePath('/en/order', 'no')).toBe('/order');
    expect(localizePath('/en/order', 'en')).toBe('/en/order');
  });

  it('detects a Norwegian browser', () => {
    expect(browserPrefersNorwegian(['nb-NO', 'en'])).toBe(true);
    expect(browserPrefersNorwegian(['nn'])).toBe(true);
    expect(browserPrefersNorwegian(['no'])).toBe(true);
    expect(browserPrefersNorwegian(['en-US', 'nb'])).toBe(false);
    expect(browserPrefersNorwegian([])).toBe(false);
  });
});
