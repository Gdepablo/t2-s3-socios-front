
import { Component, OnInit } from '@angular/core';
import { Data } from '../interfaces/data';
import { obtenerDepartamentos } from './servicioPrueba';
import { ApiService } from '../ServiciosApi/api.service';

@Component({
  selector: 'app-tabla-departamentos',
  templateUrl: './tabla-departamentos.component.html',
  styleUrls: ['./tabla-departamentos.component.css']
})
export class TablaDepartamentosComponent implements OnInit{
  gruposDepartamentos:any; 
  gruposDep:any;
  grupos = [];
  constructor(private api: ApiService){
    this.gruposDepartamentos = obtenerDepartamentos();
    this.gruposDep = [];

  }
  ngOnInit(): void {
      this.ObtenerGruposDepartamentos();
  }

  private ObtenerGruposDepartamentos(){
    this.api.getDepartamentos(
      (data) => { this.gruposDep = data; this.modificarDepartamentos();},// Maneja los datos exitosos
      (error) => { console.error(error); }// Maneja el error (opcional)
    );
  
  }
  mostrarFila(row:number){
    console.log("fila: ", row);
    let estado = this.gruposDepartamentos[row].mostrar;
    this.gruposDepartamentos[row].mostrar = !estado;
  }
  redirrecionar(url:string){
    window.location.href = url;
  }
  
 modificarDepartamentos(){
  this.gruposDep = this.gruposDep.map(
    function(objeto:any){ 
      return { 
        ...objeto, //propiedades anteriores
        mostrar: false, //nueva propiedad
        cambiarEstado:function(){this.mostrar = !this.mostrar;} //nuevo metodo
      };
    }
  );
 }
}
