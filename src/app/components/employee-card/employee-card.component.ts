import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { Employee } from '../../models/Employee.model';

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
}
