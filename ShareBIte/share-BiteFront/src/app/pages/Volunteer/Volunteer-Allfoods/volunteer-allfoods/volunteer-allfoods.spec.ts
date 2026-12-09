import { ComponentFixture, TestBed } from '@angular/core/testing';
import { VolunteerAllfoods } from './volunteer-allfoods';

describe('VolunteerAllfoods', () => {
  let component: VolunteerAllfoods;
  let fixture: ComponentFixture<VolunteerAllfoods>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VolunteerAllfoods],
    }).compileComponents();

    fixture = TestBed.createComponent(VolunteerAllfoods);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
