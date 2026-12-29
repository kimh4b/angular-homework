import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly authService = inject(Auth);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  readonly loading = signal(false);
  readonly errorMessage = signal<string | null>(null);
  readonly infoMessage = signal<string | null>(
    this.route.snapshot.queryParamMap.get('message'),
  );
  readonly returnUrl = this.route.snapshot.queryParamMap.get('returnUrl');

  readonly userForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  async submitForm() {
    if (this.userForm.invalid) {
      this.userForm.markAllAsTouched();
      return;
    }

    this.loading.set(true);
    this.errorMessage.set(null);

    const { email, password } = this.userForm.getRawValue();
    const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl');

    try {
      await this.authService.signIn(email, password);

      if (returnUrl && returnUrl !== '/login') {
        await this.router.navigateByUrl(returnUrl);
      } else if (this.authService.isAdmin()) {
        await this.router.navigate(['/admin']);
      } else {
        await this.router.navigate(['/']);
      }
    } catch (err: any) {
      this.errorMessage.set(err?.message ?? 'Invalid email or password.');
    } finally {
      this.loading.set(false);
    }
  }
}
