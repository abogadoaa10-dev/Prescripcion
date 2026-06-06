// angular import
import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from 'src/app/services/auth/auth.service';

// project import
import { SharedModule } from 'src/app/theme/shared/shared.module';

@Component({
  selector: 'app-sign-in',
  standalone: true,
  imports: [SharedModule, RouterModule],
  templateUrl: './sign-in.component.html',
  styleUrls: ['./sign-in.component.scss']
})
export default class SignInComponent {

  formLogin: FormGroup;
  constructor(private router: Router, private authService: AuthService, private fb: FormBuilder) {
    this.formLogin = this.fb.group({
      cedula: ['']
    });
  }

  async iniciarSesion() {
    if (this.formLogin.valid) {
    const cedula = this.formLogin.value.cedula;

    const loginStatus = await this.authService.login(cedula);

    if (loginStatus) {
      this.router.navigate(['/mis-procesos']);
    } else {
      alert('Usuario no encontrado');
    }
  }
  }
}
