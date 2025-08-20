export interface Usuarios {
  usuarioId: number;
  nombre: string;
  apellido: string;
  correo: string;
  rol: string;
  passwordHash: string;
  activo: boolean;
}
