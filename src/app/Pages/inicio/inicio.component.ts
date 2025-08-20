import { Component, inject, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { EquipoService } from '../../Services/equipos.service';
import { Equipos } from '../../Models/Equipo';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { ListFormat } from 'typescript';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { FormularioEquipoComponent } from '../formulario-equipo/formulario-equipo.component';
import {MatBottomSheet,MatBottomSheetModule,} from '@angular/material/bottom-sheet';
import { UbicacionesService } from '../../Services/ubicaciones.service';
import { MatIconModule } from '@angular/material/icon';
import {MatTabsModule} from '@angular/material/tabs';

@Component({
  selector: 'app-inicio',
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
    MatTabsModule
  ],
  templateUrl: './inicio.component.html',
  styleUrls: ['./inicio.component.css'],
})
export class InicioComponent implements OnInit {
  public ObtenerLista: Equipos[] = [];
  displayedColumns: string[] = [
    'tipo',
    'marca',
    'modelo',
    'ubicacion',
    'numeroSerie',
    'estado',
    'fechaAdquisicion',
    'garantiaFin',
    'acciones',
  ];

  dataSource: MatTableDataSource<Equipos> = new MatTableDataSource<Equipos>();

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  ubicacionesMap = new Map<number, string>();

  constructor(
    private router: Router,
    private bottomSheet: MatBottomSheet,
    private equipoService: EquipoService,
    private ubicacionService: UbicacionesService
  ) {
    this.obtenerEquipos();
  }

  obtenerEquipos() {
    this.equipoService.Lista().subscribe({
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
    // Se asignan después del renderizado del componente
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
    this.equipoService.Lista().subscribe({
      next: (data) => {
        console.log('Equipos obtenidos:', data);
        this.ObtenerLista = data;
      },
      error: (err) => {
        console.error('Error al obtener equipos:', err);
      },
    });
  }

  abrirFormularioNuevoEquipo() {
    const sheetRef = this.bottomSheet.open(FormularioEquipoComponent, {
      data: null, // O simplemente no pongas 'data'
    });

    sheetRef.afterDismissed().subscribe((result) => {
      if (result) {
        this.crearEquipo(result);
      }
    });
  }

  crearEquipo(equipo: Equipos) {
    this.equipoService.crear(equipo).subscribe({
      next: () => {
        console.log('Equipo creado con éxito');
        this.obtenerEquipos(); // Refrescar lista
      },
      error: (err) => console.error('Error al crear equipo:', err),
    });
  }
  
  editarEquipo(equipo: Equipos) {
    const sheetRef = this.bottomSheet.open(FormularioEquipoComponent, {
      data: equipo,
    });

    sheetRef.afterDismissed().subscribe((result) => {
      if (result) {
        this.equipoService.editar(result).subscribe({
          next: () => {
            console.log('Equipo actualizado con éxito');
            this.obtenerEquipos(); // Refresca la tabla
          },
          error: (err) => console.error('Error al actualizar equipo:', err),
        });
      }
    });
  }

  eliminarEquipo(equipoId: number) {
    if (confirm('¿Estás seguro de que deseas eliminar este equipo?')) {
      this.equipoService.Eliminar(equipoId).subscribe({
        next: () => {
          console.log('Equipo eliminado con éxito');
          this.obtenerEquipos(); // Refresca lista
        },
        error: (err) => console.error('Error al eliminar equipo:', err),
      });
    }
  }
}