import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ServicesApiService {
  private baseApi = "http://localhost:5000/"
  private urlRoles = "departamentos/roles";

  constructor(private http: HttpClient) { }


  public obtenerRolesDelBack():Observable<any>{
    // Realiza una solicitud HTTP GET para obtener la lista de roles desde tu API
    return this.http.get<any>(this.baseApi + this.urlRoles);
  }
}


