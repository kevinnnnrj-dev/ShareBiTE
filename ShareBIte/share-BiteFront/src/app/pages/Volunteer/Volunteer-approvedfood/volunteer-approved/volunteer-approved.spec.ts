import { ComponentFixture, TestBed } from '@angular/core/testing';
import { VolunteerApproved } from './volunteer-approved';

describe('VolunteerApproved', () => {
  let component: VolunteerApproved;
  let fixture: ComponentFixture<VolunteerApproved>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VolunteerApproved],
    }).compileComponents();

    fixture = TestBed.createComponent(VolunteerApproved);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
