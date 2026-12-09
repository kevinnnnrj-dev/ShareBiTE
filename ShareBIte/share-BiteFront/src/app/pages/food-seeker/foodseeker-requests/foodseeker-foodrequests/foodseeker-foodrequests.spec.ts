import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FoodseekerFoodrequests } from './foodseeker-foodrequests';

describe('FoodseekerFoodrequests', () => {
  let component: FoodseekerFoodrequests;
  let fixture: ComponentFixture<FoodseekerFoodrequests>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FoodseekerFoodrequests],
    }).compileComponents();

    fixture = TestBed.createComponent(FoodseekerFoodrequests);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
