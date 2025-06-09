import { Routes } from '@angular/router';
import { InicioComponent } from './Pages/inicio/inicio.component';
import { NavegacionComponent } from './Pages/navegacion/navegacion.component';
import { UbicacionesComponent } from './Pages/ubicaciones/ubicaciones.component';
import { UsuariosComponent } from './Pages/usuarios/usuarios.component';

export const routes: Routes = [

    {path: '',component:NavegacionComponent},
    {path: 'navegacion', component:NavegacionComponent},
    {path: 'navegacion/Id', component:NavegacionComponent},

    {path: '',component:InicioComponent},
    {path: 'inicio', component:InicioComponent},
    {path: 'inicio/Id', component:InicioComponent},

    {path: '',component:UbicacionesComponent},
    {path: 'ubicaciones', component:UbicacionesComponent},
    {path: 'ubicaciones/Id', component:UbicacionesComponent},

     {path: '',component:UsuariosComponent},
    {path: 'usuarios', component:UsuariosComponent},
    {path: 'usuarios/Id', component:UsuariosComponent},
];
