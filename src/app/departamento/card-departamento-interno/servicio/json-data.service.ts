import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})

export class JsonDataService {
  // La URL de API de JSON Server
  private baseUrl = 'http://localhost:3000/data'; 
//En el constructor del servicio, 
//inyectamos HttpClient para que podamos hacer solicitudes HTTP
  constructor(private http: HttpClient) { }

  getData(): Observable<any> {
    return this.http.get(this.baseUrl);
  }
}
