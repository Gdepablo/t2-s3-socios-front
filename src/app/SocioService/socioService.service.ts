import { EventEmitter, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import { environment } from 'src/environments/environment.development';
import {Observable} from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class SocioService {
  prueba: EventEmitter<any>= new EventEmitter();
  provincias: any[] = []
  tipoDeSociosArray: any[] = []
  tipoDeUsuariosArray:any[] = []
  areasArray: any[] = []
  constructor(private http: HttpClient) {
   }

   public saveUser(formData: any): Observable<Object> {
    let formJSON = this.formatearJSON(formData)
    return this.http.post<any>(`${environment.apiUrl}/socios`,formJSON)//Cuando haya auth vamos a tener que cambiar esto y mandar los headers de la auth
   }
   
   public updateUser(id: String, formData: any): Observable<Object> {
    let formJSON = this.formatearJSON(formData)
  return this.http.put<any>(`${environment.apiUrl}/socios/${id}`,formJSON)
}

   public getUserById(id: String): Observable<Object> {
    return this.http.get<any>(`${environment.apiUrl}/socios/${id}`)
   }

   public findAll(): Observable<Object> {
    return this.http.get<any>(`${environment.apiUrl}/socios`)
   }

   public deleteSocio(id: String): Observable<Object> {
    return this.http.delete<any>(`${environment.apiUrl}/socios/${id}`);
   }

   public formatearJSON(formData: any) {
    const telefonos = formData.get('telefono').value.toString(); // Obtener la cadena de entrada
    const telefonoArray = telefonos.split(','); // Dividir la cadena en un arreglo

    // Eliminar espacios en blanco de cada valor y agregarlos a la lista de correos electrónicos
    let telefonoList: string[] = telefonoArray.map((email: string) => email.trim());
    return {
      nombreDeEmpresa: formData.get('nombreEmpresa').value,
      razonSocial: formData.get('razonSocial').value,
      cuit: formData.get('cuit').value,
      urlSocio: formData.get('urlSocio').value,
      urlLogo: formData.get('urlLogo').value,
      areaId: formData.get('area').value.id, //Undefined, o sea que hay algo que falta.
      tipoDeSocioId: formData.get('tipoDeSocio').value.id,
      usuario: {
        tipoDeUsuarioId: formData.get('tipoDeUsuario').value.id, //Chequear este campo
        nombre: formData.get('username').value,
        contrasenia: formData.get('password').value,
      },
      ubicacion: {
        calle: formData.get('calle').value,
        altura: formData.get('altura').value,
        piso: formData.get('piso').value,
        codigoPostal: formData.get('codigoPostal').value,
        nombreProvincia: formData.get('provincia').value.nombre,
        idProvincia: formData.get('provincia').value.id
      },
      contacto: {
        mail: formData.get('mail').value,
        numeroTelefono: telefonoList, //ingresar los valores de telefono separados por coma. Por ej 5555555, 666666
      }
  }
}

  patchearFormulario(formData:any, editdata:any) { //tomo el formulario original (formData) y lo actualizo con los nuevos datos (editData)

    console.log(formData)
    console.log(editdata.usuario.tipoDeUsuario.nombreTipoUsuario)
    /* FIXEAR LUEGO CON LOS CAMBIOS AL JSON* */
      formData.patchValue({
      id: editdata.id,
      idProvincia: editdata.ubicacion.idProvincia,
      nombreEmpresa: editdata.nombreDeEmpresa,
      razonSocial: editdata.razonSocial,
      cuit: editdata.cuit,
      area: editdata.area, //esto
      tipoDeSocio: editdata.tipoDeSocio,
      tipoDeUsuario: editdata.usuario.tipoDeUsuario.nombreTipoUsuario, //Esto. Sospecho que como los enum inicializan en null no trae nada
      username: editdata.usuario.nombre, //La contraseña no se muestra
      calle: editdata.ubicacion.calle,
      altura: editdata.ubicacion.altura,
      piso: editdata.ubicacion.piso,
      codigoPostal: editdata.ubicacion.codigoPostal,
      provincia: editdata.ubicacion.nombreProvincia.value, //esto
      mail: editdata.contacto.mail,
      telefono:editdata.contacto.numeroTelefono,
      urlSocio: editdata.urlSocio,
      urlLogo:editdata.urlLogo 
    })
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
    return this.http.get<any>(`${environment.apiUrl}/tipoDeUsuario`);
  }
}
