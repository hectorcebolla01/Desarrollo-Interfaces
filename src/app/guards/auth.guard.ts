import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

// El "portero": Angular lo ejecuta ANTES de entrar en la ruta.
export const authGuard: CanActivateFn = (route, state) => {
    const auth = inject(AuthService);
    const router = inject(Router);

    if (auth.estaLogueado()) {
        return true; // puede pasar
    }

    // no puede pasar → lo mandamos a /login y apuntamos a dónde quería ir
    return router.createUrlTree(['/login'], {
        queryParams: { volver: state.url },
    });
};