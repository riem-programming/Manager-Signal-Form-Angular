import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoginValidation } from './login-validation';

describe('LoginValidation', () => {
  let component: LoginValidation;
  let fixture: ComponentFixture<LoginValidation>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoginValidation]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LoginValidation);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
