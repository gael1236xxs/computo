import { Component } from '@angular/core';
import {MatTabsModule} from '@angular/material/tabs';
import { InicioComponent } from "../inicio/inicio.component";
import { UbicacionesComponent } from "../ubicaciones/ubicaciones.component";

@Component({
  selector: 'app-navegacion',
  imports: [MatTabsModule, InicioComponent, UbicacionesComponent],
  templateUrl: './navegacion.component.html',
  styleUrl: './navegacion.component.css'
})
export class NavegacionComponent {

}
