import { TestBed } from '@angular/core/testing';
import { DOCUMENT } from '@angular/core';
import { provideRouter, Router } from '@angular/router';
import { AppComponent } from './app.component';
import { appRoutes } from './app.routes';
import { testProviders } from '../testing/test-providers';

describe('AppComponent', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [...testProviders, provideRouter(appRoutes)],
    });
  });

  function canonicalHref(): string | null {
    return (
      TestBed.inject(DOCUMENT)
        .querySelector('link[rel="canonical"]')
        ?.getAttribute('href') ?? null
    );
  }

  function ogUrl(): string | null {
    return (
      TestBed.inject(DOCUMENT)
        .querySelector('meta[property="og:url"]')
        ?.getAttribute('content') ?? null
    );
  }

  it('should create', () => {
    const fixture = TestBed.createComponent(AppComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('wraps the page content in a main landmark', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const main: HTMLElement | null =
      fixture.nativeElement.querySelector('main');
    expect(main?.querySelector('router-outlet')).toBeTruthy();
  });

  it('points canonical and og:url at the current page', async () => {
    TestBed.createComponent(AppComponent);
    const router = TestBed.inject(Router);

    await router.navigateByUrl('/about');
    expect(canonicalHref()).toBe('https://www.haargallerietfagernes.no/about');
    expect(ogUrl()).toBe('https://www.haargallerietfagernes.no/about');

    await router.navigateByUrl('/');
    expect(canonicalHref()).toBe('https://www.haargallerietfagernes.no/');
  });

  it('drops query string and trailing slash from canonical', async () => {
    TestBed.createComponent(AppComponent);
    await TestBed.inject(Router).navigateByUrl('/order/?ref=facebook');
    expect(canonicalHref()).toBe('https://www.haargallerietfagernes.no/order');
  });

  function alternates(): Record<string, string> {
    const links = TestBed.inject(DOCUMENT).querySelectorAll(
      'link[rel="alternate"][hreflang]',
    );
    return Object.fromEntries(
      Array.from(links).map((l) => [
        l.getAttribute('hreflang'),
        l.getAttribute('href'),
      ]),
    );
  }

  it('marks English pages and links both language versions', async () => {
    TestBed.createComponent(AppComponent);
    await TestBed.inject(Router).navigateByUrl('/en/about');

    const doc = TestBed.inject(DOCUMENT);
    expect(doc.documentElement.lang).toBe('en');
    expect(canonicalHref()).toBe(
      'https://www.haargallerietfagernes.no/en/about',
    );
    expect(alternates()).toEqual({
      no: 'https://www.haargallerietfagernes.no/about',
      en: 'https://www.haargallerietfagernes.no/en/about',
      'x-default': 'https://www.haargallerietfagernes.no/about',
    });
    expect(doc.title).toBe(
      'About Us - Meet Our Hairdressers | Hårgalleriet Fagernes',
    );
  });

  it('uses Norwegian on pages without /en', async () => {
    TestBed.createComponent(AppComponent);
    await TestBed.inject(Router).navigateByUrl('/en');
    await TestBed.inject(Router).navigateByUrl('/');

    expect(TestBed.inject(DOCUMENT).documentElement.lang).toBe('no');
    expect(alternates()['en']).toBe('https://www.haargallerietfagernes.no/en');
  });

  it('gives 404 pages no language alternates', async () => {
    TestBed.createComponent(AppComponent);
    await TestBed.inject(Router).navigateByUrl('/en/does-not-exist');

    expect(TestBed.inject(DOCUMENT).title).toBe(
      'Page not found | Hårgalleriet Fagernes',
    );
    expect(alternates()).toEqual({});
  });
});
