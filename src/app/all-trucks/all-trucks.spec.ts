import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AllTrucks } from './all-trucks';

describe('AllTrucks', () => {
  let component: AllTrucks;
  let fixture: ComponentFixture<AllTrucks>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AllTrucks],
    }).compileComponents();

    fixture = TestBed.createComponent(AllTrucks);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
