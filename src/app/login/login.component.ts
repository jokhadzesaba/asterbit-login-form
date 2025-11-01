import { Component, } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthSubmissionService } from '../auth-submission.service';

@Component({
  standalone: false,
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
  selector: 'app-login',
})
export class LoginComponent {
  submitted = false;
  payload$ = this.authSubmissionService.payload$;
  status$ = this.authSubmissionService.status$;
  errorMsg$ = this.authSubmissionService.errorMsg$;
  form: FormGroup;

  constructor(
    private fb: FormBuilder,
    private authSubmissionService: AuthSubmissionService
  ) {
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  onSubmit() {
    this.submitted = true;

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.authSubmissionService.submit(this.form.value);
    this.form.reset();
    this.submitted = false;
  }

  onClear() {
    this.authSubmissionService.clear();
    this.form.reset();
    this.submitted = false;
  }

  hasError(controlName: string, error: string) {
    const control = this.form.get(controlName);
    if (!control) return false;
    return control.hasError(error) && (control.touched || this.submitted);
  }
  simulateError(){
    this.authSubmissionService.simulateError()
  }
}
