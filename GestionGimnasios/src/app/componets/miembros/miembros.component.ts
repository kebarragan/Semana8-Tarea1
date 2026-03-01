import { MiembrosService } from './../../services/miembros.service';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { IMiembrosResponse } from '../../models/response/IMiembrosResponse.interface';
import { IMiembrosRequest } from '../../models/request/IMiembrosRequest.interface';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-miembros',
  imports: [ReactiveFormsModule, FormsModule, CommonModule],
  templateUrl: './miembros.component.html',
  styleUrl: './miembros.component.css'
})


export class MiembrosComponent implements OnInit {
  form!: FormGroup;

  miembros: IMiembrosResponse[] = [];
  cargando = false;

  modoEdicion = false;
  idEditando: number | null = null;

  termino = '';
  pagina = 1;
  porPagina = 7;

  constructor(
    private fb: FormBuilder,
    private MiembrosService: MiembrosService,
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      id: [0],
      nombre: ['', [Validators.required, Validators.maxLength(80)]],
      apellido: ['', [Validators.required, Validators.maxLength(80)]],
      fechaNacimiento: ['', [Validators.required]],
      tipoMembresia: ['', [Validators.required, Validators.maxLength(30)]],
    });

    this.cargar();
  }

  get f() {
    return this.form.controls;
  }

  cargar(): void {
    this.cargando = true;
    this.MiembrosService.todos().subscribe({
      next: (data) => {
        this.miembros = Array.isArray(data) ? data : [];
        this.cargando = false;
        this.pagina = 1;
      },
      error: () => {
        this.cargando = false;
      },
    });
  }

  limpiar(): void {
    this.form.reset({
      id: 0,
      nombre: '',
      apellido: '',
      fechaNacimiento: '',
      tipoMembresia: '',
    });
    this.modoEdicion = false;
    this.idEditando = null;
    this.form.markAsPristine();
    this.form.markAsUntouched();
  }

  editarFila(row: IMiembrosResponse): void {
    this.modoEdicion = true;
    this.idEditando = row.id;

    const fecha = (row.fechaNacimiento || '').toString().substring(0, 10);

    this.form.setValue({
      id: row.id,
      nombre: row.nombre ?? '',
      apellido: row.apellido ?? '',
      fechaNacimiento: fecha,
      tipoMembresia: row.tipoMembresia ?? '',
    });

    this.form.markAsPristine();
    this.form.markAsUntouched();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  guardar(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;

    const payload: IMiembrosRequest = {
      id: this.modoEdicion && this.idEditando ? this.idEditando : 0,
      nombre: (this.form.value.nombre ?? '').trim(),
      apellido: (this.form.value.apellido ?? '').trim(),
      fechaNacimiento: this.form.value.fechaNacimiento,
      tipoMembresia: (this.form.value.tipoMembresia ?? '').trim(),
    };

    this.cargando = true;

    if (this.modoEdicion && this.idEditando) {
      this.MiembrosService.editar({ ...payload, id: this.idEditando }).subscribe({
        next: () => {
          this.cargando = false;
          this.limpiar();
          this.cargar();
        },
        error: () => {
          this.cargando = false;
        },
      });
    } else {
      this.MiembrosService.nuevo(payload).subscribe({
        next: () => {
          this.cargando = false;
          this.limpiar();
          this.cargar();
        },
        error: () => {
          this.cargando = false;
        },
      });
    }
  }

  eliminarFila(row: IMiembrosResponse): void {
    const ok = confirm(`¿Eliminar a "${row.nombre} ${row.apellido}"?`);
    if (!ok) return;

    this.cargando = true;
    this.MiembrosService.eliminar(row.id).subscribe({
      next: () => {
        this.cargando = false;
        if (this.idEditando === row.id) this.limpiar();
        this.cargar();
      },
      error: () => {
        this.cargando = false;
      },
    });
  }

  buscar(): void {
    this.pagina = 1;
  }

  get miembrosFiltrados(): IMiembrosResponse[] {
    const t = (this.termino || '').trim().toLowerCase();
    if (!t) return this.miembros;

    return this.miembros.filter((m) => {
      const nombre = (m.nombre || '').toLowerCase();
      const apellido = (m.apellido || '').toLowerCase();
      const tipo = (m.tipoMembresia || '').toLowerCase();
      const fecha = (m.fechaNacimiento || '').toLowerCase();
      return (
        nombre.includes(t) ||
        apellido.includes(t) ||
        tipo.includes(t) ||
        fecha.includes(t)
      );
    });
  }

  get totalPaginas(): number {
    const total = this.miembrosFiltrados.length;
    return Math.max(1, Math.ceil(total / this.porPagina));
  }

  get miembrosPaginados(): IMiembrosResponse[] {
    const start = (this.pagina - 1) * this.porPagina;
    return this.miembrosFiltrados.slice(start, start + this.porPagina);
  }

  irPagina(p: number): void {
    if (p < 1 || p > this.totalPaginas) return;
    this.pagina = p;
  }

  siguiente(): void {
    this.irPagina(this.pagina + 1);
  }

  anterior(): void {
    this.irPagina(this.pagina - 1);
  }
}
