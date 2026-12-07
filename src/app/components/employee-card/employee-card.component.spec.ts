import { ComponentFixture, TestBed } from '@angular/core/testing';
import { testProviders } from '../../../testing/test-providers';

import { EmployeeCardComponent } from './employee-card.component';
import { EMPLOYEES } from '../../models/Employee.model';

describe('EmployeeCardComponent', () => {
  let component: EmployeeCardComponent;
  let fixture: ComponentFixture<EmployeeCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmployeeCardComponent],
      providers: testProviders,
    }).compileComponents();

    fixture = TestBed.createComponent(EmployeeCardComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('employee', EMPLOYEES[0]);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('uses the resized WebP variants of the photo', () => {
    const img: HTMLImageElement = fixture.nativeElement.querySelector('img');
    expect(img.getAttribute('src')).toBe(
      'assets/images/employees/employe_anita-600.webp',
    );
    expect(img.getAttribute('srcset')).toBe(
      'assets/images/employees/employe_anita-300.webp 300w, ' +
        'assets/images/employees/employe_anita-600.webp 600w, ' +
        'assets/images/employees/employe_anita-900.webp 900w',
    );
    expect(img.getAttribute('loading')).toBe('lazy');
  });
});
