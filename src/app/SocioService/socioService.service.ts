import { EventEmitter, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import { environment } from 'src/environments/environment.development';
import {Observable} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SocioService {
  prueba: EventEmitter<any>= new EventEmitter();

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
      cuit: formData.get('CUIT').value,
      area: formData.get('area').value,
      tipoDeSocio: formData.get('tipoDeSocio').value,
      usuario: {
        tipoDeUsuario: formData.get('tipoDeUsuario').value,
        nombre: formData.get('username').value,
        contrasenia: formData.get('password').value,
      },
      ubicacion: {
        calle: formData.get('calle').value,
        altura: formData.get('altura').value,
        piso: formData.get('piso').value,
        codigoPostal: formData.get('codigoPostal').value,
        provincia: formData.get('provincia').value,  
      },
      contacto: {
        mail: formData.get('mail').value,
        numeroTelefono: telefonoList, //ingresar los valores de telefono separados por coma. Por ej 5555555, 666666
      }
  }}
}
