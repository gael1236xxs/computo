import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { appsettings } from '../Settings/appsettings';
import { Equipos } from '../Models/Equipo';


@Injectable({
  providedIn: 'root'
})
export class EquipoService {
  private http = inject (HttpClient)
  private apiUrl: string = appsettings.apiUrl + "Equipoes"

  constructor() { }

  Lista () {
    return this.http.get<Equipos[]>(this.apiUrl); 
  }

  Obtener (equipoId: number) {
    return this.http.get<Equipos>(`${this.apiUrl}/${equipoId}`);
  }

  crear (objeto:Equipos){
    return this.http.post(this.apiUrl, objeto);
  }

 editar(equipo: Equipos) {
  return this.http.put(`${this.apiUrl}/${equipo.equipoId}`, equipo);
}

 Eliminar(equipoId: number) {
  return this.http.delete(`${this.apiUrl}/${equipoId}`);
}
}