import { Component } from '@angular/core';
import {MatTabsModule} from '@angular/material/tabs';
import { InicioComponent } from "../inicio/inicio.component";
import { UbicacionesComponent } from "../ubicaciones/ubicaciones.component";
import { UsuariosComponent } from "../usuarios/usuarios.component";
import { MantenimientosComponent } from '../mantenimiento/mantenimiento.component';

@Component({
  selector: 'app-navegacion',
  imports: [MatTabsModule, InicioComponent, UbicacionesComponent, UsuariosComponent,MantenimientosComponent],
  templateUrl: './navegacion.component.html',
  styleUrl: './navegacion.component.css'
})
export class NavegacionComponent {

}
