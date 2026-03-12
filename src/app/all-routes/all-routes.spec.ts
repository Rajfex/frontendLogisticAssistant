import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AllTruckRoutes } from './all-routes';

describe('AllRoutes', () => {
  let component: AllTruckRoutes;
  let fixture: ComponentFixture<AllTruckRoutes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AllTruckRoutes],
    }).compileComponents();

    fixture = TestBed.createComponent(AllTruckRoutes);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
