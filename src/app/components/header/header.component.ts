import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterModule } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { LanguageSwitcherComponent } from '../language-switcher/language-switcher.component';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterModule, TranslateModule, LanguageSwitcherComponent],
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
