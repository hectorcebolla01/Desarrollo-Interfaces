import { Component, inject, input, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);

  // El ?volver=/panel de la URL. Llega como input gracias a withComponentInputBinding().
  volver = input<string>();

  // true si el usuario o la contraseña son incorrectos
  errorCredenciales = signal(false);

  formulario = this.fb.nonNullable.group({
    usuario: ['', Validators.required],
    clave: ['', Validators.required],
  });

  tieneError(campo: string): boolean {
    const control = this.formulario.get(campo);
    return !!control && control.invalid && control.touched;
  }

  entrar() {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    const { usuario, clave } = this.formulario.getRawValue();

    if (this.auth.login(usuario, clave)) {
      // A donde quería ir, o al panel si no había nada
      this.router.navigateByUrl(this.volver() ?? '/panel');
    } else {
      this.errorCredenciales.set(true);
    }
  }
}