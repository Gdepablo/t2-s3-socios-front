import { Injectable, EventEmitter, Output } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import { environment } from 'src/environments/environment.development';
import {Observable, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SocioService {
  @Output() public notificarComponente: EventEmitter<any> = new EventEmitter();
  private editarSocioSubject = new Subject<String>();

  constructor(private http: HttpClient) {
   }

   public saveUser(formData: any): Observable<Object> {

    const telefonos = formData.get('telefono').value.toString(); // Obtener la cadena de entrada
    const telefonoArray = telefonos.split(','); // Dividir la cadena en un arreglo

    // Eliminar espacios en blanco de cada valor y agregarlos a la lista de correos electrónicos
      let telefonoList: string[] = telefonoArray.map((email: string) => email.trim());
      //telefonoList.forEach((telefono: string) => {telefono.replace(/[^0-9,]/g, '');}); (Esto debería ir en el HTML o algo asi)
    const formJSON = {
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
      //Url del logo
    } 
    return this.http.post<any>(`${environment.apiUrl}/socios`,formJSON)//Cuando haya auth vamos a tener que cambiar esto y mandar los headers de la auth
   }

   
   public updateUser(formData: any): Observable<Object> {
    return this.http.put<any>(`${environment.apiUrl}/socios`,formData)
  }

   public getUser(id: String): Observable<Object> {
    return this.http.get<any>(`${environment.apiUrl}/socios/${id}`)
   }

   public findAll(): Observable<Object> {
    return this.http.get<any>(`${environment.apiUrl}/socios`)
   }

   public editarSocio(id: String): void {
    this.editarSocioSubject.next(id); //Emito el mensaje
    console.log("Emiti el mensaje")
   }

   public deleteSocio(id: String): Observable<Object> {
    return this.http.delete<any>(`${environment.apiUrl}/socios/${id}`);
   }

   // Método para suscribirse al evento
  onEditarSocio() {
    return this.editarSocioSubject.asObservable();
  }



   /*public mostrarJSON(formData: any) {
    
    console.log("nombreEmpresa" + formData.get('nombreEmpresa').value), //OK
      console.log("razonSocial" + formData.get('razonSocial').value), //OK
      console.log("CUIT" + formData.get('CUIT').value), //OK
      console.log("Area" + formData.get('area').value), //OK
      console.log("tipoDeUsuario" + formData.get('tipoDeUsuario').value), //OK
      console.log("username" + formData.get('username').value), //OK
      console.log("password" + formData.get('password').value), //OK
      console.log("calle" + formData.get('calle').value), //OK
      console.log("altura" + formData.get('altura').value), //ok
      console.log("piso" + formData.get('piso').value), //OK
      console.log("codigoPostal" + formData.get('codigoPostal').value), //OK
      console.log("provincia" + formData.get('provincia').value), //OK
      console.log("mail" + formData.get('mail').value), //OK
      console.log("numeroTelefono" + formData.get('telefono').value) //OK
   }*/

}
