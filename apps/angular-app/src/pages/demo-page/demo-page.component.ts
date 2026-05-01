import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-demo-page',
  templateUrl: './demo-page.component.html',
  styleUrls: ['./demo-page.component.scss'],
})
export class DemoPageComponent implements OnInit {
  form!: FormGroup;
  isLoading = false;
  successMessage = '';

  // State for interactive examples
  buttonLoading  = false;
  counterValue   = 0;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      fullName: ['', [Validators.required, Validators.minLength(2)]],
      email:    ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]],
    });
  }

  get fullNameError(): string {
    const ctrl = this.form.get('fullName');
    if (ctrl?.touched && ctrl?.errors) {
      if (ctrl.errors['required'])  return 'Full name is required.';
      if (ctrl.errors['minlength']) return 'Name must be at least 2 characters.';
    }
    return '';
  }

  get emailError(): string {
    const ctrl = this.form.get('email');
    if (ctrl?.touched && ctrl?.errors) {
      if (ctrl.errors['required']) return 'Email address is required.';
      if (ctrl.errors['email'])    return 'Please enter a valid email address.';
    }
    return '';
  }

  get passwordError(): string {
    const ctrl = this.form.get('password');
    if (ctrl?.touched && ctrl?.errors) {
      if (ctrl.errors['required'])  return 'Password is required.';
      if (ctrl.errors['minlength']) return 'Password must be at least 8 characters.';
    }
    return '';
  }

  handleDsInput(field: string, event: CustomEvent): void {
    this.form.get(field)?.setValue(event.detail);
    this.form.get(field)?.markAsTouched();
  }

  async handleSubmit(): Promise<void> {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;

    this.isLoading = true;
    // Simulate API call
    await new Promise(r => setTimeout(r, 1800));
    this.isLoading = false;
    this.successMessage = `Welcome, ${this.form.value.fullName}!`;
    this.form.reset();
  }

  simulateLoading(): void {
    this.buttonLoading = true;
    setTimeout(() => { this.buttonLoading = false; }, 2000);
  }
}
