import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateTruck } from './create-truck';

describe('CreateTruck', () => {
  let component: CreateTruck;
  let fixture: ComponentFixture<CreateTruck>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateTruck],
    }).compileComponents();

    fixture = TestBed.createComponent(CreateTruck);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
