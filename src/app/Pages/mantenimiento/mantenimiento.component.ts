import { Component, OnInit, ViewChild } from '@angular/core';
import { MatBottomSheet, MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { Mantenimiento } from '../../Models/Mantenimiento'; // Modelo para mantenimiento
import { Router } from '@angular/router';
import { MantenimientoService } from '../../Services/mantenimiento.service';
import { FormularioMantenimientoComponent } from '../formulario-mantenimiento/formulario-mantenimiento.component';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule, } from '@angular/common';

// Servicio para mantenimiento
@Component({
  selector: 'app-mantenimientos',
  imports: [
    MatFormFieldModule,
    MatInputModule,
    MatTableModule,
    MatSortModule,
    MatPaginatorModule,
    MatCardModule,
    MatButtonModule,
    MatBottomSheetModule,
    MatIconModule,MatFormFieldModule, MatDatepickerModule, FormsModule, ReactiveFormsModule,CommonModule
  ],
  templateUrl: './mantenimiento.component.html',
  styleUrl: './mantenimiento.component.css',
})
export class MantenimientosComponent implements OnInit {
  public listaMantenimientos: Mantenimiento[] = [];
  displayedColumns: string[] = ['equipo', 'tipo', 'fecha', 'estado', 'acciones'];
  dataSource: MatTableDataSource<Mantenimiento> = new MatTableDataSource<Mantenimiento>();
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(
    private router: Router,
    private bottomSheet: MatBottomSheet,
    private mantenimientoService: MantenimientoService
  ) {}

  ngOnInit() {
    this.obtenerMantenimientos();
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  obtenerMantenimientos() {
    this.mantenimientoService.Lista().subscribe({
      next: (data) => {
        this.dataSource.data = data;
        this.dataSource.paginator = this.paginator;
        this.dataSource.sort = this.sort;
      },
      error: (err) => console.error('Error al obtener mantenimiento:', err),
    });
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value.trim().toLowerCase();
    this.dataSource.filter = filterValue;
    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  abrirFormularioNuevoMantenimiento() {
    const sheetRef = this.bottomSheet.open(FormularioMantenimientoComponent, {
      data: null,
    });
    sheetRef.afterDismissed().subscribe((result) => {
      if (result) {
        this.crearMantenimiento(result);
      }
    });
  }

  crearMantenimiento(mantenimiento: Mantenimiento) {
    this.mantenimientoService.crear(mantenimiento).subscribe({
      next: () => {
        this.obtenerMantenimientos(); // Refrescar lista
      },
      error: (err) => console.error('Error al crear mantenimiento:', err),
    });
  }

  editarMantenimiento(mantenimiento: Mantenimiento) {
    const sheetRef = this.bottomSheet.open(FormularioMantenimientoComponent, {
      data: mantenimiento,
    });
    sheetRef.afterDismissed().subscribe((result) => {
      if (result) {
        this.mantenimientoService.editar(result).subscribe({
          next: () => {
            this.obtenerMantenimientos(); // Refrescar lista
          },
          error: (err) => console.error('Error al editar mantenimiento:', err),
        });
      }
    });
  }

  eliminarMantenimiento(id: number) {
    if (confirm('¿Estás seguro de que deseas eliminar este mantenimiento?')) {
      this.mantenimientoService.Eliminar(id).subscribe({
        next: () => {
          this.obtenerMantenimientos(); // Refrescar lista
        },
        error: (err) => console.error('Error al eliminar mantenimiento:', err),
      });
    }
  }
}
