import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InputDisplay } from './input-display';

describe('InputDisplay', () => {
  let component: InputDisplay;
  let fixture: ComponentFixture<InputDisplay>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InputDisplay]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InputDisplay);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
