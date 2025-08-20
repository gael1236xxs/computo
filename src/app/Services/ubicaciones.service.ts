import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { appsettings } from '../Settings/appsettings';
import { Observable } from 'rxjs/internal/Observable';
import { Ubicacion } from '../Models/Ubicaciones';

@Injectable({
  providedIn: 'root',
})
export class UbicacionesService {
  private http = inject(HttpClient);
  private apiUrl: string = appsettings.apiUrl + 'Ubicaciones';

  constructor() {}

  getUbicaciones(): Observable<Ubicacion[]> {
    return this.http.get<Ubicacion[]>(this.apiUrl);
  }

  Lista() {
    return this.http.get<Ubicacion[]>(this.apiUrl);
  }

  Obtener(ubicacionId: number) {
    return this.http.get<Ubicacion>(`${this.apiUrl}/${ubicacionId}`);
  }

  crear(objeto: Ubicacion) {
    return this.http.post(this.apiUrl, objeto);
  }

  editar(objeto: Ubicacion) {
    return this.http.put(`${this.apiUrl}/${objeto.ubicacionId}`, objeto);
  }

  Eliminar(ubicacionId: number) {
    return this.http.delete(`${this.apiUrl}/${ubicacionId}`);
  }
}
