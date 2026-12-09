import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FoodseekerProfile } from './foodseeker-profile';

describe('FoodseekerProfile', () => {
  let component: FoodseekerProfile;
  let fixture: ComponentFixture<FoodseekerProfile>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FoodseekerProfile],
    }).compileComponents();

    fixture = TestBed.createComponent(FoodseekerProfile);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
