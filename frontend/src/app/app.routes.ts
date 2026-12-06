import { Routes } from '@angular/router';
import { Libros } from './libros/libros';

export const routes: Routes = [
  { path: '', component: Libros },
  { path: 'libros', component: Libros }
];
