// modelos/Mantenimiento.ts
export interface Mantenimiento {
    mantenimientoId: number;
    equipoId: number;
    fecha: Date;
    tipo?: string;
    descripcion?: string;
    equipo?: Equipo; // Relación con el modelo Equipo
}

export interface Equipo {
    // Aquí irían las propiedades del modelo Equipo según tu proyecto
    // Ejemplo:
    equipoId: number;
    // ... otras propiedades
}
