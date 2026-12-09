import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DonorDontaions } from './donor-dontaions';

describe('DonorDontaions', () => {
  let component: DonorDontaions;
  let fixture: ComponentFixture<DonorDontaions>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DonorDontaions],
    }).compileComponents();

    fixture = TestBed.createComponent(DonorDontaions);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
