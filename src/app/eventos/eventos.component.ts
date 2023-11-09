import { Component, OnInit } from '@angular/core';
import { ApiServicioService } from './servicios/api-servicio.service';

@Component({
  selector: 'app-eventos',
  templateUrl: './eventos.component.html',
  styleUrls: ['./eventos.component.css']
})
export class EventosComponent implements OnInit{
  eventosCopal: any[];
  loadding: boolean;
  infoCargada: boolean;

  constructor(private api: ApiServicioService) {
    this.eventosCopal = [];  
    this.loadding = true;
    this.infoCargada = false;
  }
  ngOnInit(): void {
      this.obtenerEventosCopal();
  }
  obtenerEventosCopal(){
    this.loadding = true;
    this.api.getEventosCopal(
      (data) => { this.eventosCopal = data.content;  console.log(data.content); this.loadding = false;this.infoCargada = true;},// Maneja los datos exitosos
      (data) => {this.eventosCopal = data; this.loadding = false;},//Manejo la carga de datos en caso de error.
      (error) => { console.error(error);}// Maneja el error (opcional)
    ); 
  }
}
