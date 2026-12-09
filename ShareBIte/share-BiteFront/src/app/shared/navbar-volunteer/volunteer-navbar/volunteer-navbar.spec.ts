import { ComponentFixture, TestBed } from '@angular/core/testing';
import { VolunteerNavbar } from './volunteer-navbar';

describe('VolunteerNavbar', () => {
  let component: VolunteerNavbar;
  let fixture: ComponentFixture<VolunteerNavbar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VolunteerNavbar],
    }).compileComponents();

    fixture = TestBed.createComponent(VolunteerNavbar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
