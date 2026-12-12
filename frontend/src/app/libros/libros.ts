import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { LibrosService, Libro } from '../libros.service';

@Component({
  selector: 'app-libros',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './libros.html',
  styleUrl: './libros.css'
})
export class Libros implements OnInit {
  libros: Libro[] = [];
  form: Libro = { titulo: '', autor: '', anioPublicacion: 2024, genero: '' };
  editandoId: number | null = null;
  error = '';
  exito = '';

  constructor(private service: LibrosService) {}

  ngOnInit(): void {
    this.cargar();
  }

  cargar(): void {
    this.service.listar().subscribe({
      next: data => { this.libros = data; this.error = ''; },
      error: err => { this.error = this.mensajeError(err, 'No se pudieron cargar los libros'); }
    });
  }

  guardar(formulario?: NgForm): void {
    if (!this.esValido(formulario)) return;

    this.form = {
      ...this.form,
      titulo: this.form.titulo.trim(),
      autor: this.form.autor.trim(),
      genero: this.form.genero?.trim() ?? ''
    };

    if (this.editandoId !== null) {
      this.service.actualizar(this.editandoId, this.form).subscribe({
        next: () => { this.reset(); this.exito = 'Libro actualizado correctamente.'; this.cargar(); },
        error: err => { this.error = this.mensajeError(err, 'No se pudo modificar el libro'); }
      });
    } else {
      this.service.crear(this.form).subscribe({
        next: () => { this.reset(); this.exito = 'Libro registrado correctamente.'; this.cargar(); },
        error: err => { this.error = this.mensajeError(err, 'No se pudo registrar el libro'); }
      });
    }
  }

  editar(libro: Libro): void {
    this.editandoId = libro.id ?? null;
    this.form = { ...libro };
    this.error = '';
    this.exito = '';
  }

  eliminar(id?: number): void {
    if (id == null) return;
    this.service.eliminar(id).subscribe({
      next: () => {
        if (this.editandoId === id) this.reset();
        this.error = '';
        this.exito = 'Libro eliminado correctamente.';
        this.cargar();
      },
      error: err => { this.error = this.mensajeError(err, 'No se pudo eliminar el libro'); }
    });
  }

  reset(): void {
    this.editandoId = null;
    this.form = { titulo: '', autor: '', anioPublicacion: 2024, genero: '' };
    this.error = '';
    this.exito = '';
  }

  private esValido(formulario?: NgForm): boolean {
    this.error = '';
    this.exito = '';

    if (!this.form.titulo?.trim() || !this.form.autor?.trim()) {
      this.error = 'El título y el autor son obligatorios.';
      formulario?.control.markAllAsTouched();
      return false;
    }

    if (this.form.anioPublicacion == null || !Number.isFinite(this.form.anioPublicacion) || this.form.anioPublicacion < 0) {
      this.error = 'El año de publicación debe ser un número válido.';
      formulario?.control.markAllAsTouched();
      return false;
    }

    if (formulario && !formulario.valid) {
      this.error = 'Revisa los campos marcados antes de guardar.';
      formulario.control.markAllAsTouched();
      return false;
    }

    return true;
  }

  private mensajeError(err: unknown, resumen: string): string {
    const detalle = (err as { error?: { message?: string } | string })?.error;
    const texto = typeof detalle === 'string' ? detalle : detalle?.message;
    return texto ? `${resumen}: ${texto}` : `${resumen}. Inténtalo nuevamente.`;
  }
}
