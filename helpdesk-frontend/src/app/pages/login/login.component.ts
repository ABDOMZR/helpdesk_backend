import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.component.html'
})
export class LoginComponent {
  private auth = inject(AuthService);
  private router = inject(Router);
  error = signal('');

  form = new FormGroup({
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email]
    }),
    password: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    })
  });

  submit() {
    if (this.form.invalid) return;
    this.error.set('');
    this.auth.login(this.form.getRawValue()).subscribe({
      next: response => {
        this.auth.token.set(response.token);
        this.auth.me().subscribe({
          next: user => {
            this.auth.user.set(user);
            this.router.navigate(['/tickets']);
          },
          error: () => this.error.set('Profil inaccessible')
        });
      },
      error: () => this.error.set('Connexion refusÃ©e')
    });
  }
}
