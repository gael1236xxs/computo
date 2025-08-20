import { inject, Injectable } from '@angular/core';
import { appsettings } from '../Settings/appsettings';
import { HttpClient } from '@angular/common/http';
import { Mantenimiento } from '../Models/Mantenimiento';


@Injectable({
  providedIn: 'root'
})
export class MantenimientoService {
  private http = inject(HttpClient)
  private apiUrl: string = appsettings.apiUrl + 'Mantenimientoes'

  constructor() { }



  Lista () {
    return this.http.get<Mantenimiento[]>(this.apiUrl); 
  }
  Obtener (equipoId: number) {
    return this.http.get<Mantenimiento>(`${this.apiUrl}/${equipoId}`);
  }

  crear (objeto:Mantenimiento){
    return this.http.post(this.apiUrl, objeto);
  }

editar(equipo: Mantenimiento) {
  return this.http.put(`${this.apiUrl}/${equipo.equipoId}`, equipo);
}

Eliminar(mantenimientoId: number) {
  return this.http.delete(`${this.apiUrl}/${mantenimientoId}`);
}





}
