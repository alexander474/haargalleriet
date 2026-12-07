import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { EmployeeCardComponent } from '../employee-card/employee-card.component';
import { Employee } from '../../models/Employee.model';

@Component({
  selector: 'app-team-section',
  standalone: true,
  imports: [EmployeeCardComponent],
  templateUrl: './team-section.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./team-section.component.scss'],
})
export class TeamSectionComponent {
  @Input() employees: Employee[] = [];
}
