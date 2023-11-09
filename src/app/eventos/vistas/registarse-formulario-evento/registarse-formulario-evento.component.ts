import { Component } from '@angular/core';

@Component({
  selector: 'app-registarse-formulario-evento',
  templateUrl: './registarse-formulario-evento.component.html',
  styleUrls: ['./registarse-formulario-evento.component.css']
})
export class RegistarseFormularioEventoComponent {
  inputValue: string = '';
  constructor(){
    this.validarCampo();
  }
  validarCampo() {
    const buttons = document.querySelectorAll('.btnInscripcion');
    const input = document.getElementById("input");
    const puntito= document.getElementById("validacion");
    // Esta función se encarga de la validación si es necesario.
    // No es necesario actualizar "isInvalid" en este caso.
  }
  
}
