import { CommonModule } from '@angular/common';
import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_BOTTOM_SHEET_DATA, MatBottomSheetRef } from '@angular/material/bottom-sheet';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSelectModule } from '@angular/material/select';
import { MatSortModule } from '@angular/material/sort';
import { MatTableModule} from '@angular/material/table';

@Component({
  selector: 'app-formulario-ubicaciones',
  imports: [MatFormFieldModule,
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
    MatInputModule,],
  templateUrl: './formulario-ubicaciones.component.html',
  styleUrl: './formulario-ubicaciones.component.css'
})
export class FormularioUbicacionesComponent implements OnInit{
form: FormGroup;


  constructor(
    @Inject(MAT_BOTTOM_SHEET_DATA) public data: any,
    private bottomSheetRef: MatBottomSheetRef<FormularioUbicacionesComponent>,
    private fb: FormBuilder,
  ) {
    this.form = this.fb.group({
      departamento: ['', Validators.required],
      piso: ['', Validators.required],
      oficina: ['', Validators.required],
    });
  }

ngOnInit() {
    if (this.data) {
      // Prellenar formulario para edición
      this.form.patchValue(this.data);
    }
  }

guardar() {
  if (this.form.valid) {
    const formData = {
      ...this.form.value, // <-- incluye departamento, piso y oficina
      ubicacionId: this.data?.ubicacionId, // <-- importante para edición
    };
    this.bottomSheetRef.dismiss(formData);
  } else {
    console.warn('Formulario inválido:', this.form.value);
  }
}

  cancelar() {
    this.bottomSheetRef.dismiss();
  }
}
