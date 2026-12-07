import { inject } from '@angular/core';
import { ResolveFn, Routes } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { HomepageComponent } from './pages/homepage/homepage.component';
import { AboutComponent } from './pages/about/about.component';
import { ServicesComponent } from './pages/services/services.component';
import { PricesComponent } from './pages/prices/prices.component';
import { OrderComponent } from './pages/order/order.component';
import { NotFoundComponent } from './pages/not-found/not-found.component';
import { Lang } from './i18n/language';

const TITLES: Record<Lang, Record<string, string>> = {
  no: {
    home: 'Hårgalleriet Fagernes | Frisørsalong i Valdres - Klipp, Farge & Styling',
    about: 'Om Oss - Møt Våre Frisører | Hårgalleriet Fagernes',
    services:
      'Våre Tjenester - Klipp, Farge, Brud & Mer | Hårgalleriet Fagernes',
    prices: 'Priser og Prisliste | Hårgalleriet Fagernes Frisørsalong',
    order: 'Bestill Time - Kontakt Oss | Hårgalleriet Fagernes',
    notFound: 'Siden finnes ikke | Hårgalleriet Fagernes',
  },
  en: {
    home: 'Hårgalleriet Fagernes | Hair Salon in Valdres - Cuts, Colour & Styling',
    about: 'About Us - Meet Our Hairdressers | Hårgalleriet Fagernes',
    services:
      'Our Services - Cuts, Colour, Bridal & More | Hårgalleriet Fagernes',
    prices: 'Prices and Price List | Hårgalleriet Fagernes Hair Salon',
    order: 'Book an Appointment - Contact Us | Hårgalleriet Fagernes',
    notFound: 'Page not found | Hårgalleriet Fagernes',
  },
};

/** Loads the translations before the page is shown, so text never flickers. */
const useLanguage =
  (lang: Lang): ResolveFn<unknown> =>
  () =>
    inject(TranslateService).use(lang);

function pages(lang: Lang): Routes {
  const t = TITLES[lang];
  return [
    { path: '', component: HomepageComponent, title: t['home'] },
    { path: 'about', component: AboutComponent, title: t['about'] },
    { path: 'services', component: ServicesComponent, title: t['services'] },
    { path: 'prices', component: PricesComponent, title: t['prices'] },
    { path: 'order', component: OrderComponent, title: t['order'] },
    {
      path: '**',
      component: NotFoundComponent,
      title: t['notFound'],
      data: { notFound: true },
    },
  ];
}

export const appRoutes: Routes = [
  { path: 'en', resolve: { lang: useLanguage('en') }, children: pages('en') },
  { path: '', resolve: { lang: useLanguage('no') }, children: pages('no') },
];
