import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoginWithStateManagement } from './login-with-state-management';

describe('LoginWithStateManagement', () => {
  let component: LoginWithStateManagement;
  let fixture: ComponentFixture<LoginWithStateManagement>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoginWithStateManagement]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LoginWithStateManagement);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
