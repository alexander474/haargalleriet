import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterModule } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-homepage',
  imports: [RouterModule, TranslateModule],
  templateUrl: './homepage.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './homepage.component.scss',
})
export class HomepageComponent {}
