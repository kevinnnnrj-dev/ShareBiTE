import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NavbarDonor } from './navbar-donor';

describe('NavbarDonor', () => {
  let component: NavbarDonor;
  let fixture: ComponentFixture<NavbarDonor>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NavbarDonor],
    }).compileComponents();

    fixture = TestBed.createComponent(NavbarDonor);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
