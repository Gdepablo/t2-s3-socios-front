import { Component } from '@angular/core';

@Component({
  selector: 'app-formulario-reservacion',
  templateUrl: './formulario-reservacion.component.html',
  styleUrls: ['./formulario-reservacion.component.css']
})
export class FormularioReservacionComponent {
  showModal:boolean;
  isLoadding: boolean;
  constructor() {
    this.showModal = false;
    this.isLoadding = false;
  }
  enviarFormulario(){
    this.isLoadding = true;
    setTimeout(() => {
      console.log("Delayed for 3 second.");
      this.isLoadding = false;
      this.showModal = true;
    }, 3000);
    
  }
  closeModal(){
    this.showModal = false;
  }
}
