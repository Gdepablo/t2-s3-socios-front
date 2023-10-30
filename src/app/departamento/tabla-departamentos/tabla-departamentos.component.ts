
import { Component } from '@angular/core';
import { Data } from '../interfaces/data';
import { obtenerDepartamentos } from './servicioPrueba';

@Component({
  selector: 'app-tabla-departamentos',
  templateUrl: './tabla-departamentos.component.html',
  styleUrls: ['./tabla-departamentos.component.css']
})
export class TablaDepartamentosComponent {
  gruposDepartamentos:any; 

  constructor(){
    this.gruposDepartamentos = obtenerDepartamentos();

  }
  mostrarFila(row:number){
    console.log("fila: ", row);
    let estado = this.gruposDepartamentos[row].mostrar;
    this.gruposDepartamentos[row].mostrar = !estado;
  }
  redirrecionar(url:string){
    window.location.href = url;
  }
  

}
