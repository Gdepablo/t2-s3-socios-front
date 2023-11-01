import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private base = 'http://localhost:5000';
  private apiUrlRoles = this.base + '/departamentos/roles';
  private apiUrlGrupos = this.base + '/departamentos?formato=basico';
  private apiUrlUsuarios = this.base + '/usuarios?formato=basico';
  private apiUrlDepartamentos = this.base + '/departamentos';
  private apiUrlSubDepartamento = this.base + '/subDepartamento';

  constructor(private http: HttpClient) { }

  // Método para realizar una solicitud GET y manejar errores
  getRoles(setter: (data: any) => void, errorHandler: (error: any) => void): void {
    this.http.get(this.apiUrlRoles).subscribe(
      (data) => {
        setter(data);// Llama a la función "setter" para guardar los datos
      },
      (error) => {
        // En caso de error, Llama a la función "errorHandler" si se proporciona
        if (errorHandler) {
          errorHandler(error);
        }
        // Establece una lista vacía como respuesta
        setter([]);
      }
    );
  }


  // Método para realizar una solicitud GET y manejar errores
  getUsuarios(setter: (data: any) => void, errorHandler: (error: any) => void): void {
    this.http.get(this.apiUrlUsuarios).subscribe(
      (data) => {
        setter(data);// Llama a la función "setter" para guardar los datos
      },
      (error) => {
        // En caso de error, Llama a la función "errorHandler" si se proporciona
        if (errorHandler) {
          errorHandler(error);
        }
         // Establece una lista vacía como respuesta
        setter([]);
      }
    );
  }

  // Método para realizar una solicitud GET y manejar errores
  getGrupos(setter: (data: any) => void, errorHandler: (error: any) => void): void {
    this.http.get(this.apiUrlGrupos).subscribe(
      (data) => {
        setter(data);// Llama a la función "setter" para guardar los datos
      },
      (error) => {
        // En caso de error, Llama a la función "errorHandler" si se proporciona
        if (errorHandler) {
          errorHandler(error);
        }
        // Establece una lista vacía como respuesta
        setter([]);
      }
    );
  }
  // Método para realizar una solicitud GET y manejar errores Obtien los grupos
  getDepartamentos(setter: (data: any) => void, errorHandler: (error: any) => void): void {
    this.http.get(this.apiUrlDepartamentos).subscribe(
      (data) => {
        setter(data);// Llama a la función "setter" para guardar los datos
      },
      (error) => {
        // En caso de error, Llama a la función "errorHandler" si se proporciona
        if (errorHandler) {
          errorHandler(error);
        }
        // Establece una lista vacía como respuesta
        setter([]);
      }
    );
  }

  //Post crear microDepartamento
  crearDepartamento(id: number, data: any, successCallback?: (response: any) => void, errorCallback?: (error: any) => void ): void {
    const httpOptions = { headers: new HttpHeaders({ 'Content-Type': 'application/json' }) };
    const ruta = this.apiUrlDepartamentos + `/${id}/subDepartamento`;
    this.http.post(ruta, data).subscribe(
        response => {
          if (successCallback) { successCallback(response); }
          return;
        },
        error => {
          console.log(error);
          
          if (errorCallback) { errorCallback(error); }
          return;
        }
      );
  }


  //departamentos/{idPadre}/subDepartamento/{id}
  getMicroDepartamentos(idHijo:number,setter: (data: any) => void, errorHandler: (error: any) => void): void {
    const ruta = this.apiUrlSubDepartamento + `/${idHijo}`;
    this.http.get(ruta).subscribe(
      (data) => {
        setter(data);// Llama a la función "setter" para guardar los datos
      },
      (error) => {
        // En caso de error, Llama a la función "errorHandler" si se proporciona
        if (errorHandler) {
          errorHandler(error);
        }
        // Establece una lista vacía como respuesta
        setter([]);
      }
    );
  }
}
