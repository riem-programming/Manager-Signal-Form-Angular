import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoginCustomInputs } from './login-custom-inputs';

describe('LoginCustomInputs', () => {
  let component: LoginCustomInputs;
  let fixture: ComponentFixture<LoginCustomInputs>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoginCustomInputs]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LoginCustomInputs);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
