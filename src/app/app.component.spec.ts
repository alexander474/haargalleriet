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
});
