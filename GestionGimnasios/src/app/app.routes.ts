 import { Routes } from '@angular/router';
import { MiembrosComponent } from './componets/miembros/miembros.component';
import { EntrenadoresComponent } from './componets/entrenadores/entrenadores.component';

import { EntrenamientoSesionComponent } from './componets/entrenamiento-sesion/entrenamiento-sesion.component';
import { InscripcionesSesionComponent } from './componets/inscripciones-sesion/inscripciones-sesion.component';

export const routes: Routes = [
    {
        path: '',
        component: MiembrosComponent,
        pathMatch: 'full',
    },
    {
        path: 'miembros',
        component: MiembrosComponent,      
    },
    {
        path: 'entrenadores',
        component: EntrenadoresComponent,      
    },
    {
        path: 'inscripciones-sesion',
        component: InscripcionesSesionComponent,      
    },
    {
        path: 'entrenamientos-sesion',
        component: EntrenamientoSesionComponent,      
    },
];
