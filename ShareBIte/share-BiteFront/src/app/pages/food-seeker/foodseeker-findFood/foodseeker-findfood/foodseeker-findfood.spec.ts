import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FoodseekerFindfood } from './foodseeker-findfood';

describe('FoodseekerFindfood', () => {
  let component: FoodseekerFindfood;
  let fixture: ComponentFixture<FoodseekerFindfood>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FoodseekerFindfood],
    }).compileComponents();

    fixture = TestBed.createComponent(FoodseekerFindfood);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
