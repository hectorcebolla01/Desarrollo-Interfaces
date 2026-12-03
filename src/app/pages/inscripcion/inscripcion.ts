import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-inscripcion',
  imports: [ReactiveFormsModule],
  templateUrl: './inscripcion.html',
  styleUrl: './inscripcion.scss',
})
export class Inscripcion {
  // FormBuilder: la herramienta de Angular para crear formularios (otra "taquilla")
  private fb = inject(FormBuilder);

  // Signal: true cuando el formulario se ha enviado correctamente
  enviado = signal(false);

  // El formulario: cada campo es [valor inicial, [reglas]]
  formulario = this.fb.nonNullable.group({
    nombre: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    telefono: ['', [Validators.required, Validators.pattern(/^[6789]\d{8}$/)]],
    marca: ['', [Validators.required]],
    modelo: ['', [Validators.required]],
    anio: ['', [Validators.required, Validators.min(1900), Validators.max(1990)]],
    categoria: ['', [Validators.required]],
    matricula: ['', [Validators.required, Validators.pattern(/^[A-Z0-9-]{4,10}$/i)]],
    aceptaNormas: [false, Validators.requiredTrue],

  });

  // ¿Hay que mostrar el error de este campo? Solo si es inválido Y ya se ha tocado.
  tieneError(campo: string): boolean {
    const control = this.formulario.get(campo);
    return !!control && control.invalid && control.touched;
  }

  enviar() {
    // Si hay errores: marcamos todo como "tocado" para que se vean todos los mensajes
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    // Si todo está bien: aquí se enviaría a un servidor. Lo mostramos en la consola.
    console.log('Inscripción enviada:', this.formulario.getRawValue());
    this.enviado.set(true);
  }

  // Para el botón "Inscribir otro vehículo"
  nuevaInscripcion() {
    this.formulario.reset();
    this.enviado.set(false);
  }
}