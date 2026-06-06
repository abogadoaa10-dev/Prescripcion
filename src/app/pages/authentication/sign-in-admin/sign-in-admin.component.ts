// angular import
// angular import
import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule
} from '@angular/forms';

import { Router, RouterModule } from '@angular/router';
import { AuthAdminService } from 'src/app/services/admin/auth-admin.service';
import { AuthService } from 'src/app/services/auth/auth.service';

// project import
import { SharedModule } from 'src/app/theme/shared/shared.module';

@Component({
  selector: 'app-sign-in-admin',
  standalone: true,
  imports: [
    SharedModule,
    RouterModule,
    ReactiveFormsModule
  ],
  templateUrl: './sign-in-admin.component.html',
  styleUrls: ['./sign-in-admin.component.scss']
})
export default class SignInAdminComponent {

  formLogin: FormGroup;
  loading = false;

  constructor(
    private router: Router,
    private authService: AuthAdminService,
    private fb: FormBuilder
  ) {

    this.formLogin = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      remember: [true]
    });
  }

  async iniciarSesion() {

    if (this.formLogin.invalid) {
      this.formLogin.markAllAsTouched();
      return;
    }

    this.loading = true;

    const { email, password, remember } = this.formLogin.value;

    const loginStatus = await this.authService.login(
      email,
      password
    );

    this.loading = false;

    if (loginStatus) {

      if (remember) {
        localStorage.setItem('rememberEmail', email);
      }

      this.router.navigate(['/admin/carga-masiva']);

    } else {
      alert('Correo o contraseña incorrectos');
    }
  }
}
