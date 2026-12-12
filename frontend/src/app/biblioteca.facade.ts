import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class BibliotecaFacade {
  private readonly baseUrl = '';

  constructor(private http: HttpClient) {}

  listarLibros(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/api/libros`);
  }

  buscarLibros(q: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/api/libros/buscar`, { params: { q } });
  }
}
