import { Component, ChangeDetectionStrategy } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { companyInfo } from '../../models/CompanyInfo.model';

@Component({
  selector: 'app-order',
  standalone: true,
  imports: [TranslateModule],
  templateUrl: './order.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./order.component.scss'],
})
export class OrderComponent {
  company = companyInfo;

  // Computed URLs
  get phoneUrl(): string {
    return `tel:${this.company.phoneInternational.replace(/\s/g, '')}`;
  }

  get emailUrl(): string {
    return `mailto:${this.company.email}`;
  }

  get mapsUrl(): string {
    const encodedAddress = encodeURIComponent(this.company.address);
    return `https://www.google.com/maps/search/?api=1&query=${encodedAddress}`;
  }
}
