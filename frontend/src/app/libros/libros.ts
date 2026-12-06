import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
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

  constructor(private service: LibrosService) {}

  ngOnInit(): void {
    this.cargar();
  }

  cargar(): void {
    this.service.listar().subscribe(data => this.libros = data);
  }

  guardar(): void {
    if (this.editandoId !== null) {
      this.service.actualizar(this.editandoId, this.form).subscribe(() => { this.reset(); this.cargar(); });
    } else {
      this.service.crear(this.form).subscribe(() => { this.reset(); this.cargar(); });
    }
  }

  editar(libro: Libro): void {
    this.editandoId = libro.id ?? null;
    this.form = { ...libro };
  }

  eliminar(id?: number): void {
    if (id == null) return;
    this.service.eliminar(id).subscribe(() => this.cargar());
  }

  reset(): void {
    this.editandoId = null;
    this.form = { titulo: '', autor: '', anioPublicacion: 2024, genero: '' };
  }
}
