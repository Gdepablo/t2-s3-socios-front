import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import {ApiServicioService} from '../../servicios/api-servicio.service';

export interface Evento {
  nombre: string;
  fechaInicio: string;
  organizador: string;
  fechaFinalizacion: string;
  modalidad: string;
  hora: string;
  descripcion: string;
  participantes: Participante[];
}
export interface Participante {
  nombre: string,
  empresa: string,
  email:string,
  estado:string
}
@Component({
  selector: 'app-ver-evento',
  templateUrl: './ver-evento.component.html',
  styleUrls: ['./ver-evento.component.css']
})

export class VerEventoComponent implements OnInit {
  opcionesParticipantes:Array<Participante>
  parametro: string;
  evento: Evento;
  constructor(private route: ActivatedRoute, private api:ApiServicioService) {
    this.opcionesParticipantes=[{nombre:"sdsad",empresa:"dadsas",email:"alex@gmail.com",estado:"aceptado"},{nombre:"alex",empresa:"dota",email:"alexdota@gmail.com",estado:"rechazado"},{nombre:"alex",empresa:"dota",email:"alexdota@gmail.com",estado:"pendiente"}];
    this.parametro="";
    this.evento = {
      nombre: 'prueba',
      fechaInicio: '',
      organizador: '',
      fechaFinalizacion: '',
      modalidad: '',
      hora: '',
      descripcion: '',
      participantes: [],
    };
    
  }
  ngOnInit(): void {
    this.obtenerId();
  }
  private getEvento(id:number){
    this.api.getEvento(id, 
      (response) => {
        // Manejar la respuesta exitosa aquí
        console.log('Evento obtenido:', response);
        this.evento=response;
      },
      (error) => {
        // Manejar errores aquí
        console.error('Error al obtener el evento:', error);
      }
    );
  }
  listarParticipante(){
    return this.opcionesParticipantes;
  }
  eliminarParticipante(id:string){
    this.opcionesParticipantes = this.opcionesParticipantes.filter(usuario => usuario.nombre !== id);
    console.log("Se elimino el usuario: ", id);
  }
  private obtenerId(){
    this.route.paramMap.subscribe(params => {
      let id = params.get('id');
      this.parametro = id? id: "" ; // 'id' es el nombre del parámetro definido en la ruta
      console.log("Parametro: ", this.parametro);
    });
    //se llama al proximo - llamar evento por su ID
    this.getEvento(parseInt(this.parametro));
  }
  getClasePorEstado(estado: string): string {
    if (estado === 'aceptado') {
      return 'estado-aceptado';
    } else if (estado === 'pendiente') {
      return 'estado-pendiente';
    } else {
      return 'estado-rechazado';
    }
  }
}


