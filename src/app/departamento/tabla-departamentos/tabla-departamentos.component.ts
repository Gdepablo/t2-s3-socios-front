import { Component } from '@angular/core';
import { Data } from '../interfaces/data';
import { obtenerDepartamentos } from './servicioPrueba';
@Component({
  selector: 'app-tabla-departamentos',
  templateUrl: './tabla-departamentos.component.html',
  styleUrls: ['./tabla-departamentos.component.css']
})
export class TablaDepartamentosComponent {
  mostrar:boolean = false;
  datos:any; 

  constructor(){
    this.datos = obtenerDepartamentos();
  }
  cambiarEstado(){
    this.mostrar = !this.mostrar;
    console.log("Se muestra la tabla");
  }

  tamañoListas:number = 2;
  divideEnSublistas() {
    var sublistas = [];
    for (var i = 0; i < this.datos.length; i += this.tamañoListas) {
      sublistas.push(this.datos.slice(i, i + this.tamañoListas));
    }
    return sublistas;
  }
}
