import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NavbarFoodseeker } from './navbar-foodseeker';

describe('NavbarFoodseeker', () => {
  let component: NavbarFoodseeker;
  let fixture: ComponentFixture<NavbarFoodseeker>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NavbarFoodseeker],
    }).compileComponents();

    fixture = TestBed.createComponent(NavbarFoodseeker);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
