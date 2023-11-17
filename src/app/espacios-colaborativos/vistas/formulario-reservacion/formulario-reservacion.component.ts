import { Component } from '@angular/core';
import { Formulario, Campo } from './modelos/modelos';
import { esRequerido, validarEmail } from './modelos/validacionesModelo';
@Component({
  selector: 'app-formulario-reservacion',
  templateUrl: './formulario-reservacion.component.html',
  styleUrls: ['./formulario-reservacion.component.css']
})
export class FormularioReservacionComponent {
  showModal:boolean;
  isLoadding: boolean;
  formulario: Formulario;


  constructor() {
    this.showModal = false;
    this.isLoadding = false;
    //formulario
    this.formulario = new Formulario({
      espacio:new Campo("espacio", '', [esRequerido]),
      departamento:new Campo("departamento", '', [esRequerido]),
      fechaReserva:new Campo("fechaReserva", '', [esRequerido]),
      mail: new Campo("mail", '', [esRequerido, validarEmail]),
      responsable: new Campo("responsable", '', [esRequerido]),
      horaInicio: new Campo("horaInicio", '', [esRequerido]),
      horaFin: new Campo("horaFin", '', [esRequerido])
    });
  }
  enviarFormulario(){
    this.isLoadding = true;
    console.log("Es valido: ",this.formulario.esValido());
    
    if(this.formulario.esValido()){
      setTimeout(() => {
        console.log("Delayed for 3 second.");
        this.isLoadding = false;
        this.showModal = true;
      }, 3000);
    }
    else{
      this.isLoadding = false;
    }
    
  }
  closeModal(){
    this.showModal = false;
  }
}
