 
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { EntrenadoresService } from '../../services/entrenadores.service';
import { IEntrenadoresRequest } from '../../models/request/IEntrenadoresRequest.interface';
import { IEntrenadoresResponse } from '../../models/response/IEntrenadoresResponse.interface';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-entrenadores',
  imports: [ReactiveFormsModule, FormsModule, CommonModule],
  templateUrl: './entrenadores.component.html',
  styleUrl: './entrenadores.component.css'
})

 
export class EntrenadoresComponent implements OnInit {
  form!: FormGroup;

  entrenadores: IEntrenadoresResponse[] = [];
  cargando = false;

  modoEdicion = false;
  idEditando: number | null = null;

  termino = '';
  pagina = 1;
  porPagina = 7;

  constructor(
    private fb: FormBuilder,
    private entrenadoresService: EntrenadoresService,
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      id: [0],
      nombre: ['', [Validators.required, Validators.maxLength(80)]],
      especialidad: ['', [Validators.required, Validators.maxLength(60)]],
      telefono: ['', [Validators.maxLength(20)]],
      email: ['', [Validators.email, Validators.maxLength(120)]],
    });

    this.cargar();
  }

  get f() {
    return this.form.controls;
  }

  cargar(): void {
    this.cargando = true;
    this.entrenadoresService.todos().subscribe({
      next: (data: any) => {
        this.entrenadores = Array.isArray(data) ? (data as IEntrenadoresResponse[]) : [];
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
      especialidad: '',
      telefono: '',
      email: '',
    });
    this.modoEdicion = false;
    this.idEditando = null;
    this.form.markAsPristine();
    this.form.markAsUntouched();
  }

  editarFila(row: IEntrenadoresResponse): void {
    this.modoEdicion = true;
    this.idEditando = row.id;

    this.form.setValue({
      id: row.id,
      nombre: row.nombre ?? '',
      especialidad: row.especialidad ?? '',
      telefono: row.telefono ?? '',
      email: row.email ?? '',
    });

    this.form.markAsPristine();
    this.form.markAsUntouched();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  guardar(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;

    const payload: IEntrenadoresRequest = {
      id: this.modoEdicion && this.idEditando ? this.idEditando : 0,
      nombre: (this.form.value.nombre ?? '').trim(),
      especialidad: (this.form.value.especialidad ?? '').trim(),
      telefono: (this.form.value.telefono ?? '').trim(),
      email: (this.form.value.email ?? '').trim(),
      sesiones: [],
    };

    this.cargando = true;

    if (this.modoEdicion && this.idEditando) {
      this.entrenadoresService.editar(payload as any).subscribe({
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
      this.entrenadoresService.nuevo(payload as any).subscribe({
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

  eliminarFila(row: IEntrenadoresResponse): void {
    const ok = confirm(`¿Eliminar al entrenador "${row.nombre}"?`);
    if (!ok) return;

    this.cargando = true;
    this.entrenadoresService.eliminar(row.id as any).subscribe({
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

  get entrenadoresFiltrados(): IEntrenadoresResponse[] {
    const t = (this.termino || '').trim().toLowerCase();
    if (!t) return this.entrenadores;

    return this.entrenadores.filter((e) => {
      const nombre = (e.nombre || '').toLowerCase();
      const esp = (e.especialidad || '').toLowerCase();
      const tel = (e.telefono || '').toLowerCase();
      const mail = (e.email || '').toLowerCase();
      return (
        nombre.includes(t) ||
        esp.includes(t) ||
        tel.includes(t) ||
        mail.includes(t)
      );
    });
  }

  get totalPaginas(): number {
    const total = this.entrenadoresFiltrados.length;
    return Math.max(1, Math.ceil(total / this.porPagina));
  }

  get entrenadoresPaginados(): IEntrenadoresResponse[] {
    const start = (this.pagina - 1) * this.porPagina;
    return this.entrenadoresFiltrados.slice(start, start + this.porPagina);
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
