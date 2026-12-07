import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-service-box',
  standalone: true,
  imports: [CommonModule, RouterLink, TranslateModule],
  templateUrl: './service-box.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./service-box.component.scss'],
})
export class ServiceBoxComponent {
  @Input() nameKey: string = '';
  @Input() descKey: string = '';
  @Input() icon: string = 'pi-star';
}
