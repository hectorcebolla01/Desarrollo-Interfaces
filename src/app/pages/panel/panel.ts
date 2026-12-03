import { Component, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { InscripcionesService } from '../../services/inscripciones.service';

@Component({
  selector: 'app-panel',
  imports: [DatePipe, RouterLink],
  templateUrl: './panel.html',
  styleUrl: './panel.scss',
})
export class Panel {
  auth = inject(AuthService);
  inscripcionesService = inject(InscripcionesService);
  private router = inject(Router);

  cerrarSesion() {
    this.auth.logout();
    this.router.navigateByUrl('/');
  }
}