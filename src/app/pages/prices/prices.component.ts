import {
  Component,
  OnInit,
  OnDestroy,
  ChangeDetectionStrategy,
} from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { PriceItem } from '../../models/PriceItem.model';
import { PriceListComponent } from '../../components/price-list/price-list.component';
import { LocalizePipe } from '../../i18n/localize.pipe';

interface PriceData {
  [category: string]: Array<{
    service: string;
    price: string;
  }>;
}

@Component({
  selector: 'app-prices',
  standalone: true,
  imports: [PriceListComponent, TranslateModule, RouterLink, LocalizePipe],
  templateUrl: './prices.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./prices.component.scss'],
})
export class PricesComponent implements OnInit, OnDestroy {
  /** Sett til false når nye priser er lagt inn for å vise prislisten igjen. */
  readonly pricesUpdating = false;
  priceItems: PriceItem[] = [];
  private langSubscription?: Subscription;

  constructor(
    private http: HttpClient,
    private translate: TranslateService,
  ) {}

  ngOnInit(): void {
    if (this.pricesUpdating) return;

    this.loadPriceData();

    // Reload prices when language changes
    this.langSubscription = this.translate.onLangChange.subscribe(() => {
      this.loadPriceData();
    });
  }

  ngOnDestroy(): void {
    this.langSubscription?.unsubscribe();
  }

  loadPriceData(): void {
    const lang = this.translate.getCurrentLang() || 'no';
    const priceFile = `assets/prices/prices-${lang}.json`;

    this.http.get<PriceData>(priceFile).subscribe({
      next: (data: PriceData) => {
        const priceItems: PriceItem[] = [];

        Object.keys(data).forEach((category: string) => {
          data[category].forEach((item) => {
            priceItems.push({
              service: item.service,
              price: item.price,
              category: category,
            });
          });
        });

        this.priceItems = priceItems;
      },
      error: (error) => {
        console.error('Error loading price list', error);
      },
    });
  }
}
