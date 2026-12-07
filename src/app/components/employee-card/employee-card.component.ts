import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { Employee } from '../../models/Employee.model';

/** Widths of the resized WebP variants that exist next to each photo. */
const IMAGE_WIDTHS = [300, 600, 900];

@Component({
  selector: 'app-employee-card',
  standalone: true,
  imports: [],
  templateUrl: './employee-card.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./employee-card.component.scss'],
})
export class EmployeeCardComponent {
  @Input() employee!: Employee;

  /** URL of the WebP variant of the employee photo with the given width. */
  imageUrl(width: number): string {
    return this.employee.image.replace(/\.jpg$/, `-${width}.webp`);
  }

  get srcset(): string {
    return IMAGE_WIDTHS.map((w) => `${this.imageUrl(w)} ${w}w`).join(', ');
  }
}
