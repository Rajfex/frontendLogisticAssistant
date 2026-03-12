import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditTruck } from './edit-truck';

describe('EditTruck', () => {
  let component: EditTruck;
  let fixture: ComponentFixture<EditTruck>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditTruck],
    }).compileComponents();

    fixture = TestBed.createComponent(EditTruck);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
