import { Injectable, EventEmitter, Output } from '@angular/core';
import { environment } from 'src/environments/environment.development';
import {HttpClient, HttpHeaders} from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class GenerateUserService {
  private notesArray: any[] = [];
  public observable: EventEmitter<any> = new EventEmitter();

  constructor(private http: HttpClient) {
   }

   public saveUser(formData: any): Observable<Object> {
    return this.http.post<any>('/socios',formData)//Cuando haya auth vamos a tener que cambiar esto.
   }

   public setNotes(notes: any[]) {
    this.notesArray = notes;
   }

   public getNotes() {
    return this.notesArray;
   }

}
