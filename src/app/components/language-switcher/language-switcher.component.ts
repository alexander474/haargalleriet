import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter } from 'rxjs';
import { Lang, langFromUrl, localizePath, pagePath } from '../../i18n/language';
import { dismissLanguageSuggestion } from '../language-suggestion/language-suggestion.component';

/**
 * Links to the same page in the other language (/about <-> /en/about).
 * Real links, so search engines can follow them too.
 */
@Component({
  selector: 'app-language-switcher',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './language-switcher.component.html',
  styleUrl: './language-switcher.component.scss',
})
export class LanguageSwitcherComponent {
  private readonly router = inject(Router);

  readonly languages: { code: Lang; name: string; flag: string }[] = [
    { code: 'no', name: 'Norsk', flag: '🇳🇴' },
    { code: 'en', name: 'English', flag: '🇬🇧' },
  ];

  readonly url = signal(this.router.url);

  constructor() {
    this.router.events
      .pipe(
        filter((e): e is NavigationEnd => e instanceof NavigationEnd),
        takeUntilDestroyed(inject(DestroyRef)),
      )
      .subscribe((e) => this.url.set(e.urlAfterRedirects));
  }

  currentLang(): Lang {
    return langFromUrl(this.url());
  }

  linkFor(lang: Lang): string {
    return localizePath(pagePath(this.url()), lang);
  }

  /** The visitor chose a language themselves, so stop suggesting one. */
  chosen(): void {
    dismissLanguageSuggestion();
  }
}
