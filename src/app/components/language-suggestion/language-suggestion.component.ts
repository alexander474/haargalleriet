import {
  Component,
  DestroyRef,
  ElementRef,
  PLATFORM_ID,
  inject,
  signal,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  ActivatedRouteSnapshot,
  NavigationEnd,
  Router,
  RouterLink,
} from '@angular/router';
import { filter } from 'rxjs';
import {
  Lang,
  browserPrefersNorwegian,
  langFromUrl,
  localizePath,
  pagePath,
} from '../../i18n/language';

const DISMISSED_KEY = 'languageSuggestionDismissed';

/** Remember that the visitor picked a language, so the suggestion stays away. */
export function dismissLanguageSuggestion(): void {
  try {
    localStorage.setItem(DISMISSED_KEY, '1');
  } catch {
    // Storage can be unavailable (private mode, server rendering).
  }
}

function isDismissed(): boolean {
  try {
    return localStorage.getItem(DISMISSED_KEY) === '1';
  } catch {
    return false;
  }
}

/** Texts are in the suggested language, the one the visitor understands. */
const TEXTS: Record<Lang, { message: string; action: string; close: string }> =
  {
    en: {
      message: 'This page is also available in English.',
      action: 'Show in English',
      close: 'Close',
    },
    no: {
      message: 'Denne siden finnes også på norsk.',
      action: 'Vis på norsk',
      close: 'Lukk',
    },
  };

/**
 * A small callout under the language switcher that offers the other
 * language when the browser language does not match the page. It never
 * switches by itself, so search engines and visitors always get the page
 * the URL points to. It overlays the page, so it does not move content.
 */
@Component({
  selector: 'app-language-suggestion',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './language-suggestion.component.html',
  styleUrl: './language-suggestion.component.scss',
  host: { '(window:resize)': 'place()' },
})
export class LanguageSuggestionComponent {
  private readonly router = inject(Router);
  private readonly host = inject(ElementRef<HTMLElement>);

  readonly suggestion = signal<{
    lang: Lang;
    link: string;
    texts: (typeof TEXTS)[Lang];
  } | null>(null);

  /** Where the callout sits, so its arrow points at the suggested flag. */
  readonly position = signal<{ right: number; arrow: number } | null>(null);

  constructor() {
    if (!isPlatformBrowser(inject(PLATFORM_ID))) return;
    this.router.events
      .pipe(
        filter((e): e is NavigationEnd => e instanceof NavigationEnd),
        takeUntilDestroyed(inject(DestroyRef)),
      )
      .subscribe((e) => this.update(e.urlAfterRedirects));
  }

  private update(url: string): void {
    const languages = navigator.languages?.length
      ? navigator.languages
      : [navigator.language];
    const preferred: Lang = browserPrefersNorwegian(languages) ? 'no' : 'en';
    if (isDismissed() || preferred === langFromUrl(url) || this.isNotFound()) {
      this.suggestion.set(null);
      return;
    }
    this.position.set(null);
    this.suggestion.set({
      lang: preferred,
      link: localizePath(pagePath(url), preferred),
      texts: TEXTS[preferred],
    });
    requestAnimationFrame(() => this.place());
  }

  /**
   * Put the callout under the visible flag of the suggested language. The
   * header layout differs between desktop and mobile, so this is measured.
   */
  place(): void {
    const s = this.suggestion();
    const root: HTMLElement = this.host.nativeElement;
    const box = root.querySelector<HTMLElement>('.language-suggestion');
    const container = root.parentElement;
    const flag = Array.from(
      document.querySelectorAll<HTMLElement>(
        `.lang-btn[hreflang="${s?.lang}"]`,
      ),
    ).find((el) => el.offsetParent !== null);
    if (!s || !box || !container || !flag) return;

    const c = container.getBoundingClientRect();
    const f = flag.getBoundingClientRect();
    const flagFromRight = c.right - (f.left + f.width / 2);
    const margin = 8;
    const arrowInset = 24;
    // Keep the arrow under the flag, but the box inside the viewport.
    const minRight = c.right - window.innerWidth + margin;
    const maxRight = c.right - box.offsetWidth - margin;
    const right = Math.min(
      Math.max(flagFromRight - arrowInset, minRight),
      maxRight,
    );
    this.position.set({ right, arrow: flagFromRight - right });
  }

  private isNotFound(): boolean {
    let route: ActivatedRouteSnapshot | null =
      this.router.routerState.snapshot.root;
    while (route?.firstChild) route = route.firstChild;
    return !!route?.data['notFound'];
  }

  close(): void {
    dismissLanguageSuggestion();
    this.suggestion.set(null);
  }
}
