import { Component } from '@angular/core';

@Component({
  selector: 'app-ver-mi-reservacion',
  templateUrl: './ver-mi-reservacion.component.html',
  styleUrls: ['./ver-mi-reservacion.component.css']
})
export class VerMiReservacionComponent {
  exitoBusqueda: boolean;
  errorBusqueda: boolean;
  loadding: boolean;
  //inputs
  inputCodigo:string;
  constructor() {
    this.exitoBusqueda = false;
    this.errorBusqueda = false;
    this.loadding = false;
    this.inputCodigo = '';
  }

  colsutarReserva(){
    console.log('Envio busqueda');
    
    this.loadding = true;
    setTimeout(()=>{
      if(Math.random() < 0.4){
        this.exitoBusqueda = true;
        this.errorBusqueda = false;
      }
      else{
        this.errorBusqueda = true;
      }
      this.loadding = false;
    }, 3000);
  }
  resetearVista(){
    this.exitoBusqueda = false;
    this.errorBusqueda = false;
    this.loadding = false;
    this.inputCodigo = '';
  }
  closeError(){ this.errorBusqueda = false;}
}
