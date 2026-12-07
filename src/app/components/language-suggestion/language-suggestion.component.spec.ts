import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { LanguageSuggestionComponent } from './language-suggestion.component';
import { appRoutes } from '../../app.routes';
import { testProviders } from '../../../testing/test-providers';

describe('LanguageSuggestionComponent', () => {
  let languages: string[];

  beforeEach(() => {
    localStorage.clear();
    languages = ['en-US'];
    vi.spyOn(navigator, 'languages', 'get').mockImplementation(() => languages);
    TestBed.configureTestingModule({
      imports: [LanguageSuggestionComponent],
      providers: [...testProviders, provideRouter(appRoutes)],
    });
  });

  afterEach(() => vi.restoreAllMocks());

  async function open(url: string) {
    const fixture = TestBed.createComponent(LanguageSuggestionComponent);
    await TestBed.inject(Router).navigateByUrl(url);
    fixture.detectChanges();
    return fixture;
  }

  it('offers English on a Norwegian page to an English browser', async () => {
    const fixture = await open('/prices');
    const box: HTMLElement = fixture.nativeElement;
    expect(box.querySelector('.message')?.textContent).toContain(
      'also available in English',
    );
    expect(box.querySelector('.action')?.getAttribute('href')).toBe(
      '/en/prices',
    );
  });

  it('offers Norwegian on an English page to a Norwegian browser', async () => {
    languages = ['nb-NO'];
    const fixture = await open('/en/about');
    const box: HTMLElement = fixture.nativeElement;
    expect(box.querySelector('.action')?.textContent).toContain('Vis på norsk');
    expect(box.querySelector('.action')?.getAttribute('href')).toBe('/about');
  });

  it('shows nothing when the page already has the browser language', async () => {
    const fixture = await open('/en/about');
    expect(fixture.nativeElement.querySelector('.language-suggestion')).toBe(
      null,
    );
  });

  it('stays away once closed', async () => {
    const fixture = await open('/');
    fixture.nativeElement.querySelector('.close').click();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.language-suggestion')).toBe(
      null,
    );

    await TestBed.inject(Router).navigateByUrl('/about');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.language-suggestion')).toBe(
      null,
    );
  });
});
