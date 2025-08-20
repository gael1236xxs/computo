// formulario-mantenimiento.component.ts
import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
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
import { CommonModule } from '@angular/common';
import { MAT_BOTTOM_SHEET_DATA } from '@angular/material/bottom-sheet';
import { MantenimientoService } from '../../Services/mantenimiento.service';
import { Equipos } from '../../Models/Equipo';
import { EquipoService } from '../../Services/equipos.service';


@Component({
  selector: 'app-formulario-mantenimiento',
  standalone: true,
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
  ],
  templateUrl: './formulario-mantenimiento.component.html',
  providers: [provideNativeDateAdapter()],
  styleUrl: './formulario-mantenimiento.component.css',
})
export class FormularioMantenimientoComponent implements OnInit {
  form: FormGroup;
  equipos: Equipos[] = [];
  tiposMantenimiento = ['Preventivo', 'Correctivo', 'Predictivo'];

  constructor(
    @Inject(MAT_BOTTOM_SHEET_DATA) public data: any,
    private bottomSheetRef: MatBottomSheetRef<FormularioMantenimientoComponent>,
    private fb: FormBuilder,
    private cargaEquipos: EquipoService,
    
  ) {
    this.form = this.fb.group({
      equipoId: [null, Validators.required],
      fecha: [null, Validators.required],
      tipo: ['', Validators.required],
      descripcion: [''],
    });
  }

  ngOnInit() {
    if (this.data) {
      this.form.patchValue(this.data);
    }
    this.cargarEquipos();
  }

  cargarEquipos() {
    this.cargaEquipos.Lista().subscribe({
      next: (data) => {
        this.equipos = data;
      },
    });
  }
  guardar() {
  if (this.form.valid) {
    const formData = {
      mantenimientoId: this.data?.mantenimientoId || 0, // Si es edición, incluye el ID; si es nuevo, envía 0
      equipoId: this.form.value.equipoId,
      fecha: this.formatDate(this.form.value.fecha),
      tipo: this.form.value.tipo,
      descripcion: this.form.value.descripcion,
      // No incluyas `equipo` aquí si no es necesario
    };

    // Log para verificar los datos que se enviarán
    console.log('Datos del formulario a enviar:', formData);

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
