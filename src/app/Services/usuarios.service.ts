import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { appsettings } from '../Settings/appsettings';
import { Usuarios } from '../Models/Usuarios';

@Injectable({
  providedIn: 'root'
})
export class UsuariosService {

  private http = inject(HttpClient);
  private apiUrl: string = appsettings.apiUrl + 'Usuarios';

  constructor() {}

  Lista() {
    return this.http.get<Usuarios[]>(this.apiUrl);
  }

  Obtener(usuarioId: number) {
    return this.http.get<Usuarios>(`${this.apiUrl}/${usuarioId}`);
  }

  crear(objeto: Usuarios) {
    return this.http.post(this.apiUrl, objeto);
  }

  editar(objeto: Usuarios) {
    return this.http.put(`${this.apiUrl}/${objeto.usuarioId}`, objeto);
  }

  Eliminar(usuarioId: number) {
    return this.http.delete(`${this.apiUrl}/${usuarioId}`);
  }
}
