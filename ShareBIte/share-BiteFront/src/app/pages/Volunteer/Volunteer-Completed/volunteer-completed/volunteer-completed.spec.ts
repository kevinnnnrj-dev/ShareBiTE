import { ComponentFixture, TestBed } from '@angular/core/testing';
import { VolunteerCompleted } from './volunteer-completed';

describe('VolunteerCompleted', () => {
  let component: VolunteerCompleted;
  let fixture: ComponentFixture<VolunteerCompleted>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VolunteerCompleted],
    }).compileComponents();

    fixture = TestBed.createComponent(VolunteerCompleted);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
