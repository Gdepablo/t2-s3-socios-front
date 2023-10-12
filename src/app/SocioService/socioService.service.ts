import { OnDestroy, Optional } from "@angular/core";
import { EventEmitter, Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { environment } from "src/environments/environment.development";
import { Observable } from "rxjs";

@Injectable({
  providedIn: "root",
})
export class SocioService implements OnDestroy{
  prueba: EventEmitter<any>= new EventEmitter();
  searchTextChanged: EventEmitter<any>= new EventEmitter();
  provincias: any[] = []
  tipoDeSociosArray: any[] = []
  
  tipoDeUsuariosArray:any[] = []
  areasArray: any[] = []
  sociosYProvincias: any[] = []
  constructor(private http: HttpClient) {
   }
  ngOnDestroy(): void {
    this.provincias = [];
    this.tipoDeSociosArray = [];
    this.tipoDeUsuariosArray = [];
    this.areasArray = [];
  }

  public saveUser(formData: any): Observable<Object> {
    let formJSON = this.formatearJSON(formData);
    /*const isUser = this.http.get<any>(`${environment.apiUrl}/socios/${formJSON.usuario.nombre}`);
    if (isUser) {
      return new Observable((observer) => {
        observer.error('El usuario ya existe');
      });
    }*/

    return this.http.post<any>(`${environment.apiUrl}/socios`, formJSON); //Cuando haya auth vamos a tener que cambiar esto y mandar los headers de la auth
  }

  public updateUser(id: String, formData: any): Observable<Object> {
    let formJSON = this.formatearJSON(formData);
    return this.http.put<any>(`${environment.apiUrl}/socios/${id}`, formJSON);
  }

  public getUserById(id: String): Observable<Object> {
    return this.http.get<any>(`${environment.apiUrl}/socios/${id}`);
  }

  public findAll(): Observable<Object> {
    return this.http.get<any>(`${environment.apiUrl}/socios`);
  }

  public deleteSocio(id: String): Observable<Object> {
    return this.http.delete<any>(`${environment.apiUrl}/socios/${id}`);
  }

  public formatearJSON(formData: any) {
    const telefonos = formData.get("telefono").value.toString(); // Obtener la cadena de entrada
    const telefonoArray = telefonos.split(","); // Dividir la cadena en un arreglo

    // Eliminar espacios en blanco de cada valor y agregarlos a la lista de correos electrónicos
    let telefonoList: string[] = telefonoArray.map((email: string) =>
      email.trim(),
    );
    return {
      nombreDeEmpresa: formData.get("nombreEmpresa").value,
      razonSocial: formData.get("razonSocial").value,
      cuit: formData.get("cuit").value.replace(/[^\d]/g, ""), // << llena aca
      urlSocio: formData.get("urlSocio").value,
      urlLogo: formData.get("urlLogo").value,
      areaId: formData.get("area").value.id,
      tipoDeSocioId: formData.get("tipoDeSocio").value.id,
      usuario: {
        tipoDeUsuarioId: formData.get("tipoDeUsuario").value.id,
        nombre: formData.get("username").value,
        contrasenia: formData.get("password").value,
      },
      ubicacion: {
        calle: formData.get("calle").value,
        altura: formData.get("altura").value,
        piso: formData.get("piso").value,
        codigoPostal: formData.get("codigoPostal").value,
        nombreProvincia: formData.get("provincia").value.nombre,
        idProvincia: formData.get("provincia").value.id,
      },
      contacto: {
        mail: formData.get("mail").value,
        numeroTelefono: telefonoList, //ingresar los valores de telefono separados por coma. Por ej 5555555, 666666
      },
    };
  }

  patchearFormulario(formData: any, usuarioAEditar: any) {
    //tomo el formulario original (formData) y lo actualizo con los nuevos datos (editData)
    console.log(usuarioAEditar.ubicacion);
    let provinciaSocio: any[] = [];
    provinciaSocio.push({
      nombreProvincia: usuarioAEditar.ubicacion.nombreProvincia,
      idProvincia: usuarioAEditar.ubicacion.idProvincia,
    });
    console.log(provinciaSocio);

    formData.patchValue({
      id: usuarioAEditar.id,
      idProvincia: usuarioAEditar.ubicacion.idProvincia,
      nombreEmpresa: usuarioAEditar.nombreDeEmpresa,
      razonSocial: usuarioAEditar.razonSocial,
      cuit: usuarioAEditar.cuit, //Tiene que ser un CUIT valido y real
      area: usuarioAEditar.area.area, //esto
      tipoDeSocio: usuarioAEditar.tipoDeSocio, //tipo.tipoDeSocio
      tipoDeUsuario: usuarioAEditar.usuario.tipoDeUsuario.nombre, //Esto. Sospecho que como los enum inicializan en null no trae nada
      username: usuarioAEditar.usuario.nombre, //La contraseña no se muestra
      calle: usuarioAEditar.ubicacion.calle,
      altura: usuarioAEditar.ubicacion.altura,
      piso: usuarioAEditar.ubicacion.piso,
      codigoPostal: usuarioAEditar.ubicacion.codigoPostal,
      provincia: provinciaSocio, //Seleccionar 1
      mail: usuarioAEditar.contacto.mail,
      telefono: usuarioAEditar.contacto.numeroTelefono,
      urlSocio: usuarioAEditar.urlSocio,
      urlLogo: usuarioAEditar.urlLogo,
    });
  }

  getProvincias(): Observable<Object> {
    return this.http.get<any>(`${environment.apiUrl}/provincias`);
  }

  getAreas(): Observable<Object> {
    return this.http.get<any>(`${environment.apiUrl}/area`);
  }

  getTipoDeUsuario(): Observable<Object> {
    return this.http.get<any>(`${environment.apiUrl}/tipoDeUsuario`); //No usar si el back no lo pusheo, sino va a romper
  }

  getTipoDeSocio(): Observable<Object> {
    return this.http.get<any>(`${environment.apiUrl}/tipoDeSocio`);
  }

  getSociosPorPagina(numeroPagina: number, cantSociosPorPagina: number, textoBusqueda: string) {
    if (textoBusqueda == '') {
      console.log(textoBusqueda)
      return this.http.get<any>(
        `${environment.apiUrl}/socios?page=${numeroPagina}&size=${cantSociosPorPagina}`,
      );
    } else {
      console.log(textoBusqueda + "hola")
      return this.buscarSegun(numeroPagina, cantSociosPorPagina,textoBusqueda, '');
    }
    
    //Funciona la pag 1 pero las demás no.
  }

  buscarSegun(
    numeroPagina: number,
    tamanioPagina: number,
    nombre: string,
    area: string,
  ) {
    if (area == "") {
      return this.http.get<any>(
        `${environment.apiUrl}/socios/search?page=${numeroPagina}&size=${tamanioPagina}&nombre=${nombre}`,
      );
    } else if (nombre == "") {
      return this.http.get<any>(
        `${environment.apiUrl}/socios/search?page=${numeroPagina}&size=${tamanioPagina}&area=${area}`,
      );
    } else {
      return this.http.get<any>(
        `${environment.apiUrl}/socios/search?page=${numeroPagina}&size=${tamanioPagina}&nombre=${nombre}&area=${area}`,
      );
    }
  }
}
