import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DonorDonate } from './donor-donate';

describe('DonorDonate', () => {
  let component: DonorDonate;
  let fixture: ComponentFixture<DonorDonate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DonorDonate],
    }).compileComponents();

    fixture = TestBed.createComponent(DonorDonate);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
