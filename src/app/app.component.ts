import {
  Component,
  DestroyRef,
  inject,
  DOCUMENT,
  ChangeDetectionStrategy,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { Meta } from '@angular/platform-browser';
import {
  ActivatedRouteSnapshot,
  NavigationEnd,
  Router,
  RouterOutlet,
} from '@angular/router';
import { filter } from 'rxjs';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import {
  Lang,
  SITE_URL,
  langFromUrl,
  localizePath,
  pagePath,
} from './i18n/language';

/** Texts for the meta tags in index.html, per language. */
const META: Record<
  Lang,
  { locale: string; title: string; description: string; short: string }
> = {
  no: {
    locale: 'nb_NO',
    title: 'Hårgalleriet Fagernes | Frisørsalong i Valdres',
    description:
      'Hårgalleriet Fagernes - Din personlige frisørsalong i hjertet av Valdres siden 2001. Profesjonell hårpleie, farging, klipp og styling. Bestill time i dag!',
    short:
      'Din personlige frisørsalong i hjertet av Valdres siden 2001. Profesjonell hårpleie og styling.',
  },
  en: {
    locale: 'en_GB',
    title: 'Hårgalleriet Fagernes | Hair Salon in Valdres',
    description:
      'Hårgalleriet Fagernes - Your personal hair salon in the heart of Valdres since 2001. Professional hair care, colouring, cuts and styling. Book an appointment today!',
    short:
      'Your personal hair salon in the heart of Valdres since 2001. Professional hair care and styling.',
  },
};

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, FooterComponent],
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['app.component.scss'],
})
export class AppComponent {
  private readonly document = inject(DOCUMENT);
  private readonly meta = inject(Meta);
  private readonly router = inject(Router);

  constructor() {
    this.router.events
      .pipe(
        filter((e): e is NavigationEnd => e instanceof NavigationEnd),
        takeUntilDestroyed(inject(DestroyRef)),
      )
      .subscribe((e) => this.updateHead(e.urlAfterRedirects));
  }

  private updateHead(url: string): void {
    const lang = langFromUrl(url);
    const page = pagePath(url);
    const pageUrl = SITE_URL + localizePath(page, lang);

    this.document.documentElement.lang = lang;
    this.setLink('canonical', pageUrl);
    this.meta.updateTag({ property: 'og:url', content: pageUrl });

    const m = META[lang];
    this.meta.updateTag({ name: 'description', content: m.description });
    this.meta.updateTag({ property: 'og:description', content: m.short });
    this.meta.updateTag({ name: 'twitter:description', content: m.short });
    this.meta.updateTag({ property: 'og:title', content: m.title });
    this.meta.updateTag({ name: 'twitter:title', content: m.title });
    this.meta.updateTag({ property: 'og:locale', content: m.locale });

    // Tell search engines about the other language version of this page.
    // 404 pages have no language versions.
    const alternates: Record<string, string> = this.isNotFound()
      ? {}
      : {
          no: SITE_URL + localizePath(page, 'no'),
          en: SITE_URL + localizePath(page, 'en'),
          'x-default': SITE_URL + localizePath(page, 'no'),
        };
    this.setAlternates(alternates);
  }

  private isNotFound(): boolean {
    let route: ActivatedRouteSnapshot | null =
      this.router.routerState.snapshot.root;
    while (route?.firstChild) route = route.firstChild;
    return !!route?.data['notFound'];
  }

  private setLink(rel: string, href: string): void {
    let link = this.document.head.querySelector<HTMLLinkElement>(
      `link[rel="${rel}"]`,
    );
    if (!link) {
      link = this.document.createElement('link');
      link.setAttribute('rel', rel);
      this.document.head.appendChild(link);
    }
    link.setAttribute('href', href);
  }

  private setAlternates(alternates: Record<string, string>): void {
    this.document.head
      .querySelectorAll('link[rel="alternate"][hreflang]')
      .forEach((el) => el.remove());
    for (const [hreflang, href] of Object.entries(alternates)) {
      const link = this.document.createElement('link');
      link.setAttribute('rel', 'alternate');
      link.setAttribute('hreflang', hreflang);
      link.setAttribute('href', href);
      this.document.head.appendChild(link);
    }
  }
}
