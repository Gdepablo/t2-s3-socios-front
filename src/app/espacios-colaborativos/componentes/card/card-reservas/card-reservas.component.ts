import { Component,Input } from '@angular/core';
import { partition } from 'rxjs';

@Component({
  selector: 'app-card-reservas',
  templateUrl: './card-reservas.component.html',
  styleUrls: ['./card-reservas.component.css']
})


export class CardReservasComponent {
  @Input() infoReservas:any;

  estado:number;
  mostrarModal = false;
  mostrarModalEdit=false;

  constructor(){
    this.estado=0;
    console.log("arreglo de infoReservas: ",this.infoReservas);
  }
  
  getClasePorEstado(estado: number): string {
    switch (estado) {
      case 0:
        return 'estado-cancelado';
      case 1:
        return 'estado-pendiente';
      case 2:
        return 'estado-aceptado';
      case 3:
        return 'estado-aceptado-parcial';
      case 4:
        return 'estado-rechazado';
      default:
        return 'estado-desconocido';
    }
  }
  

  abrirModal(): void {
    this.mostrarModal = true;
    console.log("Modal abierto");
  }

  cerrarModal(): void {
    this.mostrarModal = false;
    console.log("Modal cerrado");
  }
  abrirModalEdit(): void {
    this.mostrarModalEdit = true;
    console.log("Modal edit abierto");
  }

  cerrarModalEdit(): void {
    this.mostrarModalEdit = false;
    console.log("Modal edit cerrado");
  }  
 
}
