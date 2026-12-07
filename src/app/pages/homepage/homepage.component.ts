import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterModule } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { LocalizePipe } from '../../i18n/localize.pipe';

@Component({
  selector: 'app-homepage',
  imports: [RouterModule, TranslateModule, LocalizePipe],
  templateUrl: './homepage.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './homepage.component.scss',
})
export class HomepageComponent {}
