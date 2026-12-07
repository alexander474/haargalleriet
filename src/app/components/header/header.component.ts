import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterModule } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { LanguageSwitcherComponent } from '../language-switcher/language-switcher.component';
import { LanguageSuggestionComponent } from '../language-suggestion/language-suggestion.component';
import { LocalizePipe } from '../../i18n/localize.pipe';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    RouterModule,
    TranslateModule,
    LanguageSwitcherComponent,
    LanguageSuggestionComponent,
    LocalizePipe,
  ],
  templateUrl: './header.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./header.component.scss'],
})
export class HeaderComponent {
  showMobileMenu = false;

  items = [
    { labelKey: 'NAV.HOME', routerLink: '/' },
    { labelKey: 'NAV.SERVICES', routerLink: '/services' },
    { labelKey: 'NAV.ABOUT', routerLink: '/about' },
    { labelKey: 'NAV.PRICES', routerLink: '/prices' },
  ];

  toggleMobileMenu() {
    this.showMobileMenu = !this.showMobileMenu;
  }
}
