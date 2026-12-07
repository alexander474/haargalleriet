import { Pipe, PipeTransform, inject } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { Lang, localizePath } from './language';

/**
 * Turns a page path into a link in the current language:
 * "/order" stays "/order" on Norwegian pages and becomes "/en/order" on
 * English pages. Impure because the header and footer stay on screen when
 * the language changes.
 */
@Pipe({ name: 'localize', pure: false })
export class LocalizePipe implements PipeTransform {
  private readonly translate = inject(TranslateService);

  transform(path: string): string {
    const lang = (this.translate.getCurrentLang() as Lang) || 'no';
    return localizePath(path, lang);
  }
}
