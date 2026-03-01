
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { SesionesEntrenamientoService } from '../../services/entrenamientos-sesion.service';
import { ISesionEntrenamientoRequest } from '../../models/request/ISesionEntrenamientoRequest.interface';
import { ISesionEntrenamientoResponse } from '../../models/response/ISesionEntrenamientoResponse.interface';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

type EntrenadorLite = {
  id: number;
  nombre: string;
  especialidad?: string;
};
 
@Component({
  selector: 'app-entrenamiento-sesion',
  imports: [ReactiveFormsModule, FormsModule, CommonModule],
  templateUrl: './entrenamiento-sesion.component.html',
  styleUrl: './entrenamiento-sesion.component.css'
})


export class EntrenamientoSesionComponent implements OnInit {
  private RUTA_ENTRENADORES = 'https://localhost:7103/api/Entrenadores';

  form!: FormGroup;

  sesiones: ISesionEntrenamientoResponse[] = [];
  entrenadores: EntrenadorLite[] = [];

  cargando = false;
  cargandoCatalogos = false;

  modoEdicion = false;
  idEditando: number | null = null;

  termino = '';
  pagina = 1;
  porPagina = 7;

  constructor(
    private fb: FormBuilder,
    private sesionesService: SesionesEntrenamientoService,
    private http: HttpClient,
  ) {}

  ngOnInit(): void {
    const ahora = new Date();
    const iso = new Date(ahora.getTime() - ahora.getTimezoneOffset() * 60000)
      .toISOString()
      .slice(0, 16);

    this.form = this.fb.group({
      id: [0],
      titulo: ['', [Validators.required, Validators.maxLength(100)]],
      fechaHoraInicio: [iso, [Validators.required]],
      duracionMinutos: [60, [Validators.required, Validators.min(1)]],
      lugar: ['', [Validators.maxLength(120)]],
      entrenadorId: [null, [Validators.required]],
    });

    this.cargarCatalogos();
    this.cargar();
  }

  get f() {
    return this.form.controls;
  }

  cargarCatalogos(): void {
    this.cargandoCatalogos = true;

    this.http.get<any[]>(this.RUTA_ENTRENADORES).subscribe({
      next: (data) => {
        this.entrenadores = Array.isArray(data)
          ? data
              .map((x) => ({
                id: Number(x?.id ?? 0),
                nombre: (x?.nombre ?? '').toString(),
                especialidad: (x?.especialidad ?? '').toString(),
              }))
              .filter((e) => e.id > 0)
          : [];
        this.cargandoCatalogos = false;
      },
      error: () => {
        this.entrenadores = [];
        this.cargandoCatalogos = false;
      },
    });
  }

  cargar(): void {
    this.cargando = true;
    this.sesionesService.todos().subscribe({
      next: (data) => {
        this.sesiones = Array.isArray(data) ? data : [];
        this.cargando = false;
        this.pagina = 1;
      },
      error: () => {
        this.cargando = false;
      },
    });
  }

  limpiar(): void {
    const ahora = new Date();
    const iso = new Date(ahora.getTime() - ahora.getTimezoneOffset() * 60000)
      .toISOString()
      .slice(0, 16);

    this.form.reset({
      id: 0,
      titulo: '',
      fechaHoraInicio: iso,
      duracionMinutos: 60,
      lugar: '',
      entrenadorId: null,
    });

    this.modoEdicion = false;
    this.idEditando = null;
    this.form.markAsPristine();
    this.form.markAsUntouched();
  }

  editarFila(row: ISesionEntrenamientoResponse): void {
    this.modoEdicion = true;
    this.idEditando = row.id;

    const fecha = (row.fechaHoraInicio || '')
      .toString()
      .replace('Z', '')
      .slice(0, 16);

    this.form.setValue({
      id: row.id,
      titulo: row.titulo ?? '',
      fechaHoraInicio: fecha,
      duracionMinutos: row.duracionMinutos ?? 60,
      lugar: row.lugar ?? '',
      entrenadorId: row.entrenadorId ?? null,
    });

    this.form.markAsPristine();
    this.form.markAsUntouched();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  guardar(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;

    const payload: ISesionEntrenamientoRequest = {
      id: this.modoEdicion && this.idEditando ? this.idEditando : 0,
      titulo: (this.form.value.titulo ?? '').trim(),
      fechaHoraInicio: this.form.value.fechaHoraInicio,
      duracionMinutos: Number(this.form.value.duracionMinutos),
      lugar: (this.form.value.lugar ?? '').trim(),
      entrenadorId: Number(this.form.value.entrenadorId),
    };

    this.cargando = true;

    if (this.modoEdicion && this.idEditando) {
      this.sesionesService.editar({ ...(payload as any), id: this.idEditando } as any).subscribe({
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
      this.sesionesService.nuevo(payload as any).subscribe({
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

  eliminarFila(row: ISesionEntrenamientoResponse): void {
    const ok = confirm(`¿Eliminar la sesión "${row.titulo}"?`);
    if (!ok) return;

    this.cargando = true;
    this.sesionesService.eliminar(row.id).subscribe({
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

  getNombreEntrenador(id: number): string {
    const e = this.entrenadores.find((x) => x.id === id);
    return e ? e.nombre : `Entrenador #${id}`;
  }

  get sesionesFiltradas(): ISesionEntrenamientoResponse[] {
    const t = (this.termino || '').trim().toLowerCase();
    if (!t) return this.sesiones;

    return this.sesiones.filter((s) => {
      const id = (s.id ?? '').toString().toLowerCase();
      const titulo = (s.titulo ?? '').toLowerCase();
      const lugar = (s.lugar ?? '').toLowerCase();
      const fecha = (s.fechaHoraInicio ?? '').toLowerCase();
      const entrenador = this.getNombreEntrenador(s.entrenadorId).toLowerCase();
      const dur = (s.duracionMinutos ?? '').toString().toLowerCase();

      return (
        id.includes(t) ||
        titulo.includes(t) ||
        lugar.includes(t) ||
        fecha.includes(t) ||
        entrenador.includes(t) ||
        dur.includes(t)
      );
    });
  }

  get totalPaginas(): number {
    const total = this.sesionesFiltradas.length;
    return Math.max(1, Math.ceil(total / this.porPagina));
  }

  get sesionesPaginadas(): ISesionEntrenamientoResponse[] {
    const start = (this.pagina - 1) * this.porPagina;
    return this.sesionesFiltradas.slice(start, start + this.porPagina);
  }

  siguiente(): void {
    if (this.pagina < this.totalPaginas) this.pagina++;
  }

  anterior(): void {
    if (this.pagina > 1) this.pagina--;
  }
}
