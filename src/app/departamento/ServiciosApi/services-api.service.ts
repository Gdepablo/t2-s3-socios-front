import { Grupo, Rol } from './../formulario-departamento/formulario-departamento.component';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';


@Injectable({
  providedIn: 'root'
})
export class APIService {
  private base = 'http://localhost:5000';
  private apiUrlRoles = this.base + '/departamentos/roles'; // Reemplaza con tu URL real
  private apiUrlGrupos = this.base + '/departamentos?formato=basico';
  constructor(private http: HttpClient) {}

  getRoles(): Observable<Rol[]> {
    return this.http.get<Rol[]>(this.apiUrlRoles).pipe(
      catchError((error:any) => {
        console.error('Error en la solicitud:', error);
        return of([]); // En caso de error, emite una lista vacía
      })
    );
  }
  getGrupos(): Observable<Grupo[]> {
    return this.http.get<Grupo[]>(this.apiUrlGrupos).pipe(
      catchError((error:any) => {
        console.error('Error en la solicitud:', error);
        return of([]); // En caso de error, emite una lista vacía
      })
    );
  }
}