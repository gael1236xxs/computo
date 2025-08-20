import { Component, ViewChild } from '@angular/core';
import { MatBottomSheet, MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { Usuarios } from '../../Models/Usuarios';
import { Router } from '@angular/router';
import { UbicacionesService } from '../../Services/ubicaciones.service';
import { UsuariosService } from '../../Services/usuarios.service';
import { FormularioUsuariosComponent } from '../formulario-usuarios/formulario-usuarios.component';

@Component({
  selector: 'app-usuarios',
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
  templateUrl: './usuarios.component.html',
  styleUrl: './usuarios.component.css',
})
export class UsuariosComponent {
  public ObtenerLista: Usuarios[] = [];
  displayedColumns: string[] = [
    'nombre',
    'apellido',
    'correo',
    'rol',
    'activo',
    'acciones',
  ];

 dataSource: MatTableDataSource<Usuarios> =
    new MatTableDataSource<Usuarios>();

usuariosMap = new Map<number, string>();

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;
  
   constructor(
    private router: Router,
    private bottomSheet: MatBottomSheet,
    private usuarioService: UsuariosService
  ) {
    this.obtenerUsuarios();
  }

  obtenerUsuarios() {
    this.usuarioService.Lista().subscribe({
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
    this.usuarioService.Lista().subscribe({
      next: (ubicaciones) => {
        ubicaciones.forEach((u) => {
          this.usuariosMap.set(u.usuarioId, u.nombre);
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
    this.usuarioService.Lista().subscribe({
      next: (data) => {
        console.log('Equipos obtenidos:', data);
        this.ObtenerLista = data;
      },
      error: (err) => {
        console.error('Error al obtener equipos:', err);
      },
    });
  }

crearUsuario(objeto: Usuarios) {
    this.usuarioService.crear(objeto).subscribe({
      next: () => {
        console.log('Equipo creado con éxito');
        this.obtenerUsuarios(); // Refrescar lista
      },
      error: (err) => console.error('Error al crear usuario:', err),
    });
  }

  editarUsuario(objeto: Usuarios) {
    const sheetRef = this.bottomSheet.open(FormularioUsuariosComponent, {
      data: objeto,
    });

    sheetRef.afterDismissed().subscribe((result) => {
      if (result) {
        this.usuarioService.editar(result).subscribe({
          next: () => {
            console.log('Equipo actualizado con éxito');
            this.obtenerUsuarios(); // Refresca la tabla
          },
          error: (err) => console.error('Error al actualizar equipo:', err),
        });
      }
    });
  }

  eliminarUsuario(usuarioId: number) {
    if (confirm('¿Estás seguro de que deseas eliminar este usuario?')) {
      this.usuarioService.Eliminar(usuarioId).subscribe({
        next: () => {
          console.log('Equipo eliminado con éxito');
          this.obtenerUsuarios(); // Refresca lista
        },
        error: (err) => console.error('Error al eliminar usuario:', err),
      });
    }
  }

abrirFormularioNuevoUsuario() {
    const sheetRef = this.bottomSheet.open(FormularioUsuariosComponent, {
      data: null, // O simplemente no pongas 'data'
    });

    sheetRef.afterDismissed().subscribe((result) => {
      if (result) {
        this.crearUsuario(result);
      }
    });
  }
}
