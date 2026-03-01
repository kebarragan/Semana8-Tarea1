import { CommonModule } from "@angular/common";
import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from "@angular/forms";
import { ISesionInscripcionesResponse } from "../../models/response/ISesionInscripcionesResponse.interface";
import { InscripcionesSesionService } from "../../services/inscripciones-sesion.service";
import { HttpClient } from "@angular/common/http";
import { ISesionInscripcionesRequest } from "../../models/request/ISesionInscripcionesRequest.interface";

type MiembroLite = { id: number; nombre: string; apellido: string };
type SesionLite = { id: number; titulo: string };

@Component({
  selector: 'app-inscripciones-sesion',
  imports: [ReactiveFormsModule, FormsModule, CommonModule],
  templateUrl: './inscripciones-sesion.component.html',
  styleUrl: './inscripciones-sesion.component.css'
})

export class InscripcionesSesionComponent implements OnInit {
  private RUTA_MIEMBROS = 'https://localhost:7103/api/Miembros';
  private RUTA_SESIONES = 'https://localhost:7103/api/SesionesEntrenamientos';

  form!: FormGroup;

  inscripciones: ISesionInscripcionesResponse[] = [];
  miembros: MiembroLite[] = [];
  sesiones: SesionLite[] = [];

  cargando = false;
  cargandoCatalogos = false;

  modoEdicion = false;
  idEditando: number | null = null;

  termino = '';
  pagina = 1;
  porPagina = 7;

  constructor(
    private fb: FormBuilder,
    private inscripcionesService: InscripcionesSesionService,
    private http: HttpClient,
  ) {}

  ngOnInit(): void {
    const ahora = new Date();
    const iso = new Date(ahora.getTime() - ahora.getTimezoneOffset() * 60000)
      .toISOString()
      .slice(0, 16);

    this.form = this.fb.group({
      id: [0],
      miembroId: [null, [Validators.required]],
      sesionId: [null, [Validators.required]],
      fechaInscripcion: [iso, [Validators.required]],
      estado: ['ACTIVA', [Validators.required, Validators.maxLength(20)]],
    });

    this.cargarCatalogos();
    this.cargar();
  }

  get f() {
    return this.form.controls;
  }

  cargarCatalogos(): void {
    this.cargandoCatalogos = true;

    const reqMiembros = this.http.get<any[]>(this.RUTA_MIEMBROS);
    const reqSesiones = this.http.get<any[]>(this.RUTA_SESIONES);

    reqMiembros.subscribe({
      next: (data) => {
        this.miembros = Array.isArray(data)
          ? data.map((x) => ({
              id: Number(x?.id ?? 0),
              nombre: (x?.nombre ?? '').toString(),
              apellido: (x?.apellido ?? '').toString(),
            })).filter((m) => m.id > 0)
          : [];
        this.cargandoCatalogos = false;
      },
      error: () => {
        this.miembros = [];
        this.cargandoCatalogos = false;
      },
    });

    reqSesiones.subscribe({
      next: (data) => {
        console.log(data);
        this.sesiones = Array.isArray(data)       
        
          ? data.map((x) => ({
              id: Number(x?.id ?? 0),
              titulo: (x?.titulo ?? x?.nombre ?? 'Sesión').toString(),
            })).filter((s) => s.id > 0)
          : [];
      },
      error: () => {
        this.sesiones = [];
      },
    });
  }

  cargar(): void {
    this.cargando = true;
    this.inscripcionesService.todos().subscribe({
      next: (data) => {
        this.inscripciones = Array.isArray(data) ? data : [];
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
      miembroId: null,
      sesionId: null,
      fechaInscripcion: iso,
      estado: 'ACTIVA',
    });

    this.modoEdicion = false;
    this.idEditando = null;
    this.form.markAsPristine();
    this.form.markAsUntouched();
  }

  editarFila(row: ISesionInscripcionesResponse): void {
    this.modoEdicion = true;
    this.idEditando = row.id;

    const fecha = (row.fechaInscripcion || '')
      .toString()
      .replace('Z', '')
      .slice(0, 16);

    this.form.setValue({
      id: row.id,
      miembroId: row.miembroId,
      sesionId: row.sesionId,
      fechaInscripcion: fecha,
      estado: row.estado ?? 'ACTIVA',
    });

    this.form.markAsPristine();
    this.form.markAsUntouched();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  guardar(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;

    const payload: ISesionInscripcionesRequest = {
      id: this.modoEdicion && this.idEditando ? this.idEditando : 0,
      miembroId: Number(this.form.value.miembroId),
      sesionId: Number(this.form.value.sesionId),
      fechaInscripcion: this.form.value.fechaInscripcion,
      estado: (this.form.value.estado ?? 'ACTIVA').trim(),
    };

    this.cargando = true;

    if (this.modoEdicion && this.idEditando) {
      this.inscripcionesService.editar({ ...payload, id: this.idEditando }).subscribe({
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
      this.inscripcionesService.nuevo(payload).subscribe({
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

  eliminarFila(row: ISesionInscripcionesResponse): void {
    const ok = confirm(`¿Eliminar la inscripción #${row.id}?`);
    if (!ok) return;

    this.cargando = true;
    this.inscripcionesService.eliminar(row.id).subscribe({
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

  getNombreMiembro(id: number): string {
    const m = this.miembros.find((x) => x.id === id);
    return m ? `${m.nombre} ${m.apellido}`.trim() : `Miembro #${id}`;
  }

  getTituloSesion(id: number): string {
    const s = this.sesiones.find((x) => x.id === id);
    return s ? s.titulo : `Sesión #${id}`;
  }

  get inscripcionesFiltradas(): ISesionInscripcionesResponse[] {
    const t = (this.termino || '').trim().toLowerCase();
    if (!t) return this.inscripciones;

    return this.inscripciones.filter((i) => {
      const id = (i.id ?? '').toString().toLowerCase();
      const miembroTxt = this.getNombreMiembro(i.miembroId).toLowerCase();
      const sesionTxt = this.getTituloSesion(i.sesionId).toLowerCase();
      const estado = (i.estado ?? '').toLowerCase();
      const fecha = (i.fechaInscripcion ?? '').toLowerCase();
      return (
        id.includes(t) ||
        miembroTxt.includes(t) ||
        sesionTxt.includes(t) ||
        estado.includes(t) ||
        fecha.includes(t)
      );
    });
  }

  get totalPaginas(): number {
    const total = this.inscripcionesFiltradas.length;
    return Math.max(1, Math.ceil(total / this.porPagina));
  }

  get inscripcionesPaginadas(): ISesionInscripcionesResponse[] {
    const start = (this.pagina - 1) * this.porPagina;
    return this.inscripcionesFiltradas.slice(start, start + this.porPagina);
  }

  siguiente(): void {
    if (this.pagina < this.totalPaginas) this.pagina++;
  }

  anterior(): void {
    if (this.pagina > 1) this.pagina--;
  }
}