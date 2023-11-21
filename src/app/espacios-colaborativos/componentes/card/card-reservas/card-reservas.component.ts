import { Component,Input } from '@angular/core';
import { partition } from 'rxjs';

@Component({
  selector: 'app-card-reservas',
  templateUrl: './card-reservas.component.html',
  styleUrls: ['./card-reservas.component.css']
})


export class CardReservasComponent {
  
  @Input() infoReservas:any;

  estado:string;
  constructor(){
    this.estado='aceptado';
    console.log("arreglo de infoReservas: ",this.infoReservas);
  }
  getClasePorEstado(estado: string): string {
    if (estado === 'aceptado') {
      return 'estado-aceptado';
    } else if (estado === 'pendiente') {
      return 'estado-pendiente';
    } else {
      return 'estado-rechazado';
    }
  }
  
 
}
