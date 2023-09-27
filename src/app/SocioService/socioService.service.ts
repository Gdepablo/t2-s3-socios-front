import { Injectable, EventEmitter, Output } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import { environment } from 'src/environments/environment.development';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SocioService {
  private notesArray: any[] = [];
  public observable: EventEmitter<any> = new EventEmitter(); //Ver si borrar

  constructor(private http: HttpClient) {
   }

   public saveUser(formData: any): Observable<Object> {

    const formJSON = {
      nombreDeEmpresa: formData.nombreDeEmpresa,
      razonSocial: formData.razonSocial,
      cuit: formData.CUIT,
      area: formData.area,
      usuario: {
        tipoDeUsuario: formData.tipoDeUsuario,
        nombre: formData.username,
        contrasenia: formData.password,
      },
      ubicacion: {
        calle: formData.domicilio,
        altura: formData.altura,
        piso: formData.piso,
        codigoPostal: formData.codigoPostal,
        provincia: formData.provincia,  
      },
      contacto: {
        mail: formData.mail,
        numeroTelefono: formData.telefono,
      }
    }

    return this.http.post<any>(`${environment.apiUrl}/socios`,formJSON)//Cuando haya auth vamos a tener que cambiar esto y mandar los headers de la auth
   }

}
