import { Injectable, computed, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {
    // Credenciales SIMULADAS (en una app real las comprobaría un servidor)
    private readonly USUARIO = 'organizacion';
    private readonly CLAVE = 'classic2027';

    // Signal privado: solo este servicio puede cambiarlo
    private usuarioActual = signal<string | null>(null);

    // Versión de solo lectura para el resto de la app
    usuario = this.usuarioActual.asReadonly();

    // true si hay alguien conectado
    estaLogueado = computed(() => this.usuarioActual() !== null);

    login(usuario: string, clave: string): boolean {
        if (usuario === this.USUARIO && clave === this.CLAVE) {
            this.usuarioActual.set(usuario);
            return true;
        }
        return false;
    }

    logout() {
        this.usuarioActual.set(null);
    }
}