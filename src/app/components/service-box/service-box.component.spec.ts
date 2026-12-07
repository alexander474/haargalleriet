import { ComponentFixture, TestBed } from '@angular/core/testing';
import { testProviders } from '../../../testing/test-providers';

import { ServiceBoxComponent } from './service-box.component';

describe('ServiceBoxComponent', () => {
  let component: ServiceBoxComponent;
  let fixture: ComponentFixture<ServiceBoxComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ServiceBoxComponent],
      providers: testProviders,
    }).compileComponents();

    fixture = TestBed.createComponent(ServiceBoxComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
