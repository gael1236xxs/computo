import { Component, Inject, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatBottomSheetRef } from '@angular/material/bottom-sheet';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { MatTableModule } from '@angular/material/table';
import { MatSelectModule } from '@angular/material/select';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatIconModule } from '@angular/material/icon';
import { UbicacionesService } from '../../Services/ubicaciones.service';
import { Ubicacion } from '../../Models/Ubicaciones';
import { CommonModule } from '@angular/common';
import { MAT_BOTTOM_SHEET_DATA } from '@angular/material/bottom-sheet';

interface Food {
  value: string;
  viewValue: string;
}

@Component({
  selector: 'app-formulario-equipo',
  imports: [
    MatFormFieldModule,
    MatInputModule,
    MatTableModule,
    MatSortModule,
    MatPaginatorModule,
    MatCardModule,
    MatButtonModule,
    ReactiveFormsModule,
    MatSelectModule,
    MatDatepickerModule,
    MatIconModule,
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatSelectModule,
    MatInputModule,
  ],
  templateUrl: './formulario-equipo.component.html',
  providers: [provideNativeDateAdapter()],
  styleUrl: './formulario-equipo.component.css',
})
export class FormularioEquipoComponent implements OnInit {
  form: FormGroup;
  ubicaciones: Ubicacion[] = [];
  estados = ['Activo', 'Inactivo', 'Pendiente'];

  constructor(
    @Inject(MAT_BOTTOM_SHEET_DATA) public data: any,
    private bottomSheetRef: MatBottomSheetRef<FormularioEquipoComponent>,
    private fb: FormBuilder,
    private ubicacionesService: UbicacionesService
  ) {
    this.form = this.fb.group({
      tipo: ['', Validators.required],
      marca: ['', Validators.required],
      modelo: ['', Validators.required],
      numeroSerie: ['', Validators.required],
      estado: ['', Validators.required],
      fechaAdquisicion: ['', Validators.required],
      garantiaFin: ['', Validators.required],
      ubicacionId: [null, Validators.required],
    });
  }

  ngOnInit() {
    if (this.data) {
      // Prellenar formulario para edición
      this.form.patchValue(this.data);
    }
    this.cargarUbicaciones();
  }

  cargarUbicaciones() {
    this.ubicacionesService.getUbicaciones().subscribe({
      next: (data) => {
        this.ubicaciones = data;
      },
    });
  }

  guardar() {
    if (this.form.valid) {
      const formData = {
        equipoId: this.data?.equipoId, // <-- aquí agregas el id original
        ...this.form.value,
        fechaAdquisicion: this.formatDate(this.form.value.fechaAdquisicion),
        garantiaFin: this.formatDate(this.form.value.garantiaFin),
      };
      this.bottomSheetRef.dismiss(formData);
    } else {
      console.warn('Formulario inválido:', this.form.value);
    }
  }

  formatDate(date: any): string {
    if (!date) return '';

    // Si es string, conviértelo a Date
    if (typeof date === 'string') {
      date = new Date(date);
    }

    if (date instanceof Date && !isNaN(date.getTime())) {
      const year = date.getFullYear();
      const month = ('0' + (date.getMonth() + 1)).slice(-2);
      const day = ('0' + date.getDate()).slice(-2);
      return `${year}-${month}-${day}`;
    }

    return '';
  }

  cancelar() {
    this.bottomSheetRef.dismiss();
  }
}
