import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-card',
  templateUrl: './card.component.html',
  styleUrls: ['./card.component.css']
})
export class CardComponent implements OnInit{
  @Input() infoEvento: any;
  @Input() estados: any = [];
  nuevoEstado: string;
  idNuevoestado: number;
  modificar: boolean;
  redireccionar(url:string):void{
    //window.location.href = url;
    console.log(url);
    
  }

  constructor() {
    this.nuevoEstado = "";
    this.modificar = false;
    this.idNuevoestado = 0;
  }

  ngOnInit(): void {
      
  }
  ver(){
    if(this.infoEvento){
      window.location.href = '/eventos/ver-evento/' + this.infoEvento.id;
    }
  }
  editar(){
    window.location.href = '/eventos/editar-evento/' + this.infoEvento.id
  }
  seCambioEstado(){
    if (this.nuevoEstado!== ""){
      return this.nuevoEstado !== this.infoEvento.estado;
    }
    return false;
  }
  modificarEstado(nuevo: string, id:number){
    console.log("Nuevo id: ", id);
    
    this.idNuevoestado = id;
    this.nuevoEstado = nuevo;
  }
  editarMiEstado(){
    this.modificar = !this.modificar;
  }
  editarEstadoEvento(){
    console.log("Se modificara el estado del evento a: ",this.idNuevoestado);
    //logica post
    
  }
}
