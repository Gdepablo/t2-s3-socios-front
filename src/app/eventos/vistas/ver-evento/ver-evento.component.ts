import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import {ApiServicioService} from '../../servicios/api-servicio.service';
//Creamos las interfaces que utilizaremos
export interface Fecha{
  inicio:string,
  fin:string
}
export interface Rol {
  id: number;
  fechaCreacion: string;
  fechaBaja: string | null;
  rol: string;
}
export interface TipoUsuario {
  id: number;
  fechaCreacion: string;
  fechaBaja: string | null;
  nombreTipoUsuario: string;
}
export interface Ubicacion {
  id: number;
  fechaCreacion: string;
  fechaBaja: string | null;
  calle: string;
  altura: number;
  codigoPostal: number;
  piso: number;
  provincia: string;
  localidad: string;
}
export interface Usuario {
  id: number;
  fechaCreacion: string;
  fechaBaja: string | null;
  nickName: string;
  nombre: string;
  apellido: string;
  tipoDeUsuario:TipoUsuario;
  nombreCompleto: string;
}
export interface Autoridad {
  id: number;
  fechaCreacion: string;
  fechaBaja: string | null;
  rol: Rol;
  usuario: Usuario;
}

export interface Departamento {
  id: number;
  fechaCreacion: string;
  fechaBaja: string | null;
  icono: string;
  nombreDeDepartamento: string;
  descripcion: string;
  autoridades: Autoridad[];
  usuariosAsociados: any[]; // Puedes especificar el tipo correcto si es necesario
}

export interface Participante {
  nombre: string,
  apellido:string,
  organizacion: string,
  email:string,
}
export interface Evento {
  id: number;
  fechaCreacion: string;
  fechaBaja: string | null;
  flyer: string;
  nombre: string;
  descripcion: string;
  fecha: {
    inicio: string;
    fin: string;
  };
  tipo: string;
  urlInvitacion: string;
  urlEncuentro: string;
  participantes: Array<Participante>; // Puedes especificar el tipo correcto si es necesario
  depto: Departamento;
  estado: {
    id: number;
    fechaCreacion: string;
    fechaBaja: string | null;
    nombre: string;
  };
  ubicacion: Ubicacion;
}

@Component({
  selector: 'app-ver-evento',
  templateUrl: './ver-evento.component.html',
  styleUrls: ['./ver-evento.component.css']
})

export class VerEventoComponent implements OnInit {
  parametro: string;
  evento: Evento;
  horaInicio:string;
  horaFin:string;
  fechaInicio:string;
  fechaFin:string;
  
  constructor(private route: ActivatedRoute, private api:ApiServicioService) {
    //para capturar el id de la ruta donde estamos y pedir con un get el evento segun id
    this.parametro="";
    // Inicialización del objeto evento
    this.evento = {
    id: 1,
    fechaCreacion: '2023-11-07T13:36:27.0376928',
    fechaBaja: null,
    flyer: 'url imagen',
    nombre: 'Encuentro Anual de emprendedores',
    descripcion: 'En la Feria de Alimentos Saludables, encontrarás una amplia variedad de opciones deliciosas y nutritivas, desde productos orgánicos hasta platos preparados con ingredientes frescos y naturales. Nuestro evento reúne a productores locales, chefs talentosos y amantes de la comida consciente en un ambiente festivo que celebra la sostenibilidad y el cuidado de la salud.o',
    fecha: {
      inicio: '2023-11-11T15:05:00',
      fin: '2023-03-12T17:07:00',
    },
    tipo: 'HIBRIDO',
    urlInvitacion: 'link',
    urlEncuentro: 'meet.google.com/abc-def-ghi',
    participantes:[ 
      {nombre: "alex",
      apellido:"aceptado",
      organizacion: "dota",
      email:"alexdota@gmail.com",},
      {nombre: "alex",
      apellido:"aceptado",
      organizacion: "dota",
      email:"alexdota@gmail.com"},
      {nombre: "alex",
      apellido:"rechazado",
      organizacion: "cavana",
      email:"alexcavana@gmail.com"},
      {nombre: "alex",
      apellido:"pendiente",
      organizacion: "romero",
      email:"alexromero@gmail.com"}],
    depto: {
      id: 2,
      fechaCreacion: '2023-11-07T13:36:21.276279',
      fechaBaja: null,
      icono: 'icono',
      nombreDeDepartamento: 'Departamento micro prueba',
      descripcion: 'Un departamento micro',
      autoridades: [
        {
          id: 2,
          fechaCreacion: '2023-11-07T13:36:21.260544',
          fechaBaja: null,
          rol: {
            id: 2,
            fechaCreacion: '2023-11-07T13:36:21.073052',
            fechaBaja: null,
            rol: 'Presidente',
          },
          usuario: {
            id: 2,
            fechaCreacion: '2023-11-07T13:36:20.948048',
            fechaBaja: null,
            nickName: 'usuario2',
            nombre: 'Alejandro',
            apellido: 'Bestani',
            tipoDeUsuario: {
              id: 3,
              fechaCreacion: '2023-11-07T13:36:20.885544',
              fechaBaja: null,
              nombreTipoUsuario: 'PLENARIO',
            },
            nombreCompleto: 'Alejandro Bestani',
          },
        },
      ],
      usuariosAsociados: [],
    },
    estado: {
      id: 1,
      fechaCreacion: '2023-11-07T13:36:27.0236851',
      fechaBaja: null,
      nombre: 'SIN COMENZAR',
    },
    ubicacion: {
      id: 1,
      fechaCreacion: '2023-11-07T13:36:27.0236851',
      fechaBaja: null,
      calle: 'Una calle',
      altura: 123,
      codigoPostal: 157,
      piso: 1,
      provincia: 'Buenos Aires',
      localidad: 'Mar del Plata',
    },
    };
   
    this.horaInicio=this.obtenerhora(this.evento.fecha.inicio);
    this.horaFin=this.obtenerhora(this.evento.fecha.fin);
    this.fechaInicio=this.obtenerfecha(this.evento.fecha.inicio);
    this.fechaFin=this.obtenerfecha(this.evento.fecha.fin);
  }

  ngOnInit(): void {
    this.obtenerId();
  }
  public obtenerId(){
    this.route.paramMap.subscribe(params => {
      let id = params.get('id');
      this.parametro = id? id: "" ; // 'id' es el nombre del parámetro definido en la ruta
      console.log("Parametro: ", this.parametro);
    });
    //se llama al proximo - llamar evento por su ID
    this.getEvento(parseInt(this.parametro));
  }
  public getEvento(id:number){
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
    return this.evento.participantes;
  }
  eliminarParticipante(id:string){
    this.evento.participantes = this.evento.participantes.filter(usuario => usuario.nombre !== id);
    console.log("Se elimino el usuario: ", id);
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
  private obtenerhora(fecha:string){
    let arreglo=[];
    arreglo=fecha.split('T');
    return arreglo[1].slice(0,-3);
  }
  private obtenerfecha(fecha:string){
    let arreglo=[];
    arreglo=fecha.split('T');
    return arreglo[0];
  }
}


