import { Component } from '@angular/core';

@Component({
  selector: 'app-card-agregar',
  templateUrl: './card-agregar.component.html',
  styleUrls: ['./card-agregar.component.css']
})
export class CardAgregarComponent {
  redireccionar(){
    window.location.href = "departamentos/agregar-departamento";
  }
}
