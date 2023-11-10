import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class ApiServicioService {
  private base = 'http://localhost:5000';
  private urlEventos = this.base + '/eventos';
  private urlCrearEvento = this.urlEventos + '/crear-evento'
  private urlProvincias = this.base + '/provincias'
  private urlDepartamentos = this.base + '/subDepartamento?formato=basico'
  private urlEstados = this.base + '/eventos/estados';
  private baseURL = 'URL_DE_TU_SERVIDOR';
  constructor(private http: HttpClient) { }
  
  /* funciones generales */
  getProvincias(setter: (data: any) => void, errorHandler: (error: any) => void): void {
    this.http.get(this.urlProvincias).subscribe(
      (data) => { setter(data); },// Llama a la función "setter" para guardar los datos
      (error) => {
        // En caso de error, Llama a la función "errorHandler" si se proporciona
        if (errorHandler) { errorHandler(error); }
        setter([]);// Establece una lista vacía como respuesta
      }
    );
  }

  getLocalidades(idProvincia:number | string, setter: (data: any) => void, errorHandler: (error: any) => void): void {
    let url = this.urlProvincias + `/${idProvincia}/localidades`;
    this.http.get(url).subscribe(
      (data) => { setter(data); },// Llama a la función "setter" para guardar los datos
      (error) => {
        // En caso de error, Llama a la función "errorHandler" si se proporciona
        if (errorHandler) { errorHandler(error); }
        setter([]);// Establece una lista vacía como respuesta
      }
    );
  }
  getDepartamentos(setter: (data: any) => void, errorHandler: (error: any) => void): void {
    this.http.get(this.urlDepartamentos).subscribe(
      (data) => { setter(data); },// Llama a la función "setter" para guardar los datos
      (error) => {
        // En caso de error, Llama a la función "errorHandler" si se proporciona
        if (errorHandler) { errorHandler(error); }
        setter([]);// Establece una lista vacía como respuesta
      }
    );
  }
  getEstados(setter: (data: any) => void, errorHandler: (error: any) => void): void {
    this.http.get(this.urlEstados).subscribe(
      (data) => { setter(data); },// Llama a la función "setter" para guardar los datos
      (error) => {
        // En caso de error, Llama a la función "errorHandler" si se proporciona
        if (errorHandler) { errorHandler(error); }
        setter([]);// Establece una lista vacía como respuesta
      }
    );
  }
  /* ########################################################################################################################## */
  /* LLAMADAS PROPIAS DE CREAR EVENTOS */
  /* obtengo la info para el formulario crear evento */
  requisitosEventos(setter: (data: any) => void, errorHandler: (error: any) => void): void {
    this.http.get(this.urlEventos).subscribe(
      (data) => { setter(data); },// Llama a la función "setter" para guardar los datos
      (error) => {
        // En caso de error, Llama a la función "errorHandler" si se proporciona
        if (errorHandler) { errorHandler(error); }
        setter([]);// Establece una lista vacía como respuesta
      }
    );
  }
  /* Get para obtener el evento por su id */
  getEvento(id : number, successCallback?: (response: any) => void, errorCallback?: (error: any) => void ): void {
    const ruta = this.urlEventos + `/${id}`
    this.http.get(ruta).subscribe(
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

  /* POST para crear el evento */
  postEvento(data: any, successCallback?: (response: any) => void, errorCallback?: (error: any) => void ): void {
    this.http.post(this.urlEventos, data).subscribe(
        response => { 
          if (successCallback) { successCallback(response); }
          console.log(response);
          return;
        },
        error => {
          console.log(error);
          if (errorCallback) { errorCallback(error); }
          return;
        }
      );
  }
  /* Put para editar un evento por su id */
  putEvento(id : number, data: any, successCallback?: (response: any) => void, errorCallback?: (error: any) => void ): void {
    const ruta = this.urlEventos + `/${id}`
    this.http.put(ruta, data).subscribe(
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

  /* Delete para borrar un evento por su id */
  deleteEvento(id : number, successCallback?: (response: any) => void, errorCallback?: (error: any) => void ): void {
    const ruta = this.urlEventos + `/${id}`
    this.http.delete(ruta).subscribe(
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
  
  getEventosCopal(setter: (data: any) => void, setterError: (data: any) => void, errorHandler: (error: any) => void): void {
    this.http.get(this.urlEventos).subscribe(
      (data) => { setter(data); },// Llama a la función "setter" para guardar los datos
      (error) => {
        // En caso de error, Llama a la función "errorHandler" si se proporciona
        if (errorHandler) { errorHandler(error); }
        setterError([]);// Establece una lista vacía como respuesta
      }
    );
  }

  //Get para obtener Usuarios para registraseParticipantes
  getUsuarios(): Observable<any> {
    const url = `${this.baseURL}/usuarios?formato=basico`;
    return this.http.get(url);
  }
  /* ########################################################################################################################## */
}
