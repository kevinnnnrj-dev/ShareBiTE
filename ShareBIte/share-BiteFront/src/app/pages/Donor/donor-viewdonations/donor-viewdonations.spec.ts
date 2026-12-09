import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DonorViewdonations } from './donor-viewdonations';

describe('DonorViewdonations', () => {
  let component: DonorViewdonations;
  let fixture: ComponentFixture<DonorViewdonations>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DonorViewdonations],
    }).compileComponents();

    fixture = TestBed.createComponent(DonorViewdonations);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
