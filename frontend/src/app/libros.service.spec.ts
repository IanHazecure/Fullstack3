import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { LibrosService } from './libros.service';

describe('LibrosService', () => {
  let service: LibrosService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()]
    });
    service = TestBed.inject(LibrosService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  it('should list libros', () => {
    service.listar().subscribe(res => expect(res.length).toBe(1));
    const req = httpMock.expectOne('/api/libros');
    expect(req.request.method).toBe('GET');
    req.flush([{ id: 1, titulo: 'T', autor: 'A', anioPublicacion: 2024, genero: 'G' }]);
  });

  it('should create libro', () => {
    const libro = { titulo: 'T', autor: 'A', anioPublicacion: 2024, genero: 'G' };
    service.crear(libro).subscribe(res => expect(res.id).toBe(2));
    const req = httpMock.expectOne('/api/libros');
    expect(req.request.method).toBe('POST');
    req.flush({ id: 2, ...libro });
  });

  it('should delete libro', () => {
    service.eliminar(1).subscribe();
    const req = httpMock.expectOne('/api/libros/1');
    expect(req.request.method).toBe('DELETE');
    req.flush(null);
  });
});
