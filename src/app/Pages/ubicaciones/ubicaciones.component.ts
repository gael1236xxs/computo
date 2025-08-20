import { Component, OnInit, ViewChild } from '@angular/core';
import {
  MatBottomSheet,
  MatBottomSheetModule,
} from '@angular/material/bottom-sheet';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { Ubicacion } from '../../Models/Ubicaciones';
import { Router } from '@angular/router';
import { UbicacionesService } from '../../Services/ubicaciones.service';
import { FormularioUbicacionesComponent } from '../formulario-ubicaciones/formulario-ubicaciones.component';

@Component({
  selector: 'app-ubicaciones',
  imports: [
    MatFormFieldModule,
    MatInputModule,
    MatTableModule,
    MatSortModule,
    MatPaginatorModule,
    MatCardModule,
    MatButtonModule,
    MatBottomSheetModule,
    MatIconModule,
  ],
  templateUrl: './ubicaciones.component.html',
  styleUrl: './ubicaciones.component.css',
})
export class UbicacionesComponent implements OnInit {
  public ObtenerLista: Ubicacion[] = [];
  displayedColumns: string[] = ['departamento', 'piso', 'oficina', 'acciones'];

  dataSource: MatTableDataSource<Ubicacion> =
    new MatTableDataSource<Ubicacion>();

  ubicacionesMap = new Map<number, string>();

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(
    private router: Router,
    private bottomSheet: MatBottomSheet,
    private ubicacionService: UbicacionesService
  ) {
    this.obtenerUbicaciones();
  }

  obtenerUbicaciones() {
    this.ubicacionService.Lista().subscribe({
      next: (data) => {
        console.log('Datos recibidos:', data);
        this.dataSource = new MatTableDataSource(data);
        this.dataSource.paginator = this.paginator;
        this.dataSource.sort = this.sort;
      },
      error: (err) => console.error(err),
    });
  }

  ngOnInit() {
    this.ObtenerLista_E();
    this.ubicacionService.getUbicaciones().subscribe({
      next: (ubicaciones) => {
        ubicaciones.forEach((u) => {
          this.ubicacionesMap.set(u.ubicacionId, u.departamento);
        });
      },
      error: (err) => {
        console.error('Error al obtener ubicaciones:', err);
      },
    });
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value
      .trim()
      .toLowerCase();
    this.dataSource.filter = filterValue;

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  ObtenerLista_E() {
    this.ubicacionService.Lista().subscribe({
      next: (data) => {
        console.log('Equipos obtenidos:', data);
        this.ObtenerLista = data;
      },
      error: (err) => {
        console.error('Error al obtener equipos:', err);
      },
    });
  }

  crearEquipo(ubicacion: Ubicacion) {
    this.ubicacionService.crear(ubicacion).subscribe({
      next: () => {
        console.log('Equipo creado con éxito');
        this.obtenerUbicaciones(); // Refrescar lista
      },
      error: (err) => console.error('Error al crear equipo:', err),
    });
  }

  editarUbicacion(objeto: Ubicacion) {
    const sheetRef = this.bottomSheet.open(FormularioUbicacionesComponent, {
      data: objeto,
    });

    sheetRef.afterDismissed().subscribe((result) => {
      if (result) {
        this.ubicacionService.editar(result).subscribe({
          next: () => {
            console.log('Equipo actualizado con éxito');
            this.obtenerUbicaciones(); // Refresca la tabla
          },
          error: (err) => console.error('Error al actualizar equipo:', err),
        });
      }
    });
  }

  eliminarUbicacion(ubicacionId: number) {
    if (confirm('¿Estás seguro de que deseas eliminar este equipo?')) {
      this.ubicacionService.Eliminar(ubicacionId).subscribe({
        next: () => {
          console.log('Equipo eliminado con éxito');
          this.obtenerUbicaciones(); // Refresca lista
        },
        error: (err) => console.error('Error al eliminar equipo:', err),
      });
    }
  }

abrirFormularioNuevoEquipo() {
    const sheetRef = this.bottomSheet.open(FormularioUbicacionesComponent, {
      data: null, // O simplemente no pongas 'data'
    });

    sheetRef.afterDismissed().subscribe((result) => {
      if (result) {
        this.crearEquipo(result);
      }
    });
  }
}
