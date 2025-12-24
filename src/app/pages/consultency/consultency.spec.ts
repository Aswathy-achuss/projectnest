import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Consultency } from './consultency';

describe('Consultency', () => {
  let component: Consultency;
  let fixture: ComponentFixture<Consultency>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Consultency]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Consultency);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
