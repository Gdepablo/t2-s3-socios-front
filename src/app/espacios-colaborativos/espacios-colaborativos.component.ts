import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {MatInputModule} from '@angular/material/input';
import {MatSelectModule} from '@angular/material/select';
import {MatFormFieldModule} from '@angular/material/form-field';

interface Food {
  value: string;
  viewValue: string;
}
@Component({
  selector: 'app-espacios-colaborativos',
  templateUrl: './espacios-colaborativos.component.html',
  styleUrls: ['./espacios-colaborativos.component.css'],
})
export class EspaciosColaborativosComponent {
  
  reservasCopal: any[];
  loadding: boolean;
  infoCargada: boolean;
  seAplicoFiltro: boolean;
  //Opciones
  opcionesDepartamentos: any[];
  opcionesEstados: any[];
  opcionesTipoReserva: any[];
  //Formulario
  selectDepartamento:number;
  selectEstado: number;
  selectModalidad: string;
  inputNombre: string;
  //Paginable
  totalPaginas: number;
  paginaActual : number; // Página actual
  foods: Food[] = [
    {value: 'steak-0', viewValue: 'Steak'},
    {value: 'pizza-1', viewValue: 'Pizza'},
    {value: 'tacos-2', viewValue: 'Tacos'},
  ];
  mostrarModal = false;
  constructor(){
    this.opcionesTipoReserva = ['ACEPTADO', 'PENDIENTE', 'RECHAZADO'];
    this.opcionesDepartamentos = [];
    this.opcionesEstados = [];
    this.loadding = true;
    this.infoCargada = false;
    this.reservasCopal = [
      {nroReserva: 1, espacioSala: 'Sala 3', fechaCompleta: 'Viernes, 30 de Noviembre 2023', hora: '13:00-14:00', personaCargo: 'Juan Perez', estado:'aceptado'},
      {nroReserva: 2, espacioSala: 'Sala 1', fechaCompleta: 'Martes, 5 de Diciembre 2023', hora: '10:30-11:30', personaCargo: 'María Rodríguez', estado:'pendiente'},
      {nroReserva: 3, espacioSala: 'Sala 2', fechaCompleta: 'Lunes, 10 de Diciembre 2023', hora: '15:00-16:00', personaCargo: 'Pedro Gómez', estado:'rechazado'},
      {nroReserva: 4, espacioSala: 'Sala 4', fechaCompleta: 'Miércoles, 15 de Diciembre 2023', hora: '09:00-10:00', personaCargo: 'Laura Fernández', estado:'aceptado'},
      {nroReserva: 5, espacioSala: 'Sala 1', fechaCompleta: 'Jueves, 20 de Diciembre 2023', hora: '14:30-15:30', personaCargo: 'Carlos Martínez', estado:'pendiente'},
      {nroReserva: 6, espacioSala: 'Sala 3', fechaCompleta: 'Viernes, 25 de Diciembre 2023', hora: '11:00-12:00', personaCargo: 'Ana Ruiz', estado:'aceptado'},
      {nroReserva: 6, espacioSala: 'Sala 3', fechaCompleta: 'Viernes, 25 de Diciembre 2023', hora: '11:00-12:00', personaCargo: 'Ana Ruiz', estado:'aceptado'},
      {nroReserva: 6, espacioSala: 'Sala 3', fechaCompleta: 'Viernes, 25 de Diciembre 2023', hora: '11:00-12:00', personaCargo: 'Ana Ruiz', estado:'aceptado'},
      {nroReserva: 1, espacioSala: 'Sala 3', fechaCompleta: 'Viernes, 30 de Noviembre 2023', hora: '13:00-14:00', personaCargo: 'Juan Perez', estado:'aceptado'},
      {nroReserva: 2, espacioSala: 'Sala 1', fechaCompleta: 'Martes, 5 de Diciembre 2023', hora: '10:30-11:30', personaCargo: 'María Rodríguez', estado:'pendiente'},
      {nroReserva: 3, espacioSala: 'Sala 2', fechaCompleta: 'Lunes, 10 de Diciembre 2023', hora: '15:00-16:00', personaCargo: 'Pedro Gómez', estado:'rechazado'},
      {nroReserva: 4, espacioSala: 'Sala 4', fechaCompleta: 'Miércoles, 15 de Diciembre 2023', hora: '09:00-10:00', personaCargo: 'Laura Fernández', estado:'aceptado'},
      {nroReserva: 5, espacioSala: 'Sala 1', fechaCompleta: 'Jueves, 20 de Diciembre 2023', hora: '14:30-15:30', personaCargo: 'Carlos Martínez', estado:'pendiente'},
      {nroReserva: 6, espacioSala: 'Sala 3', fechaCompleta: 'Viernes, 25 de Diciembre 2023', hora: '11:00-12:00', personaCargo: 'Ana Ruiz', estado:'aceptado'},
      {nroReserva: 6, espacioSala: 'Sala 3', fechaCompleta: 'Viernes, 25 de Diciembre 2023', hora: '11:00-12:00', personaCargo: 'Ana Ruiz', estado:'aceptado'},
      {nroReserva: 6, espacioSala: 'Sala 3', fechaCompleta: 'Viernes, 25 de Diciembre 2023', hora: '11:00-12:00', personaCargo: 'Ana Ruiz', estado:'aceptado'}
    ];  
    console.log("reservas cantidad: ",this.reservasCopal.length);
    this.loadding = true;
    this.infoCargada = false;
    this.seAplicoFiltro = false;
    this.selectDepartamento = 0;
    this.selectEstado = 0;
    this.selectModalidad = 'Por Modalidad';
    this.inputNombre = '';
    this.totalPaginas = 0;
    this.paginaActual = 0;
  }
  redireccionar(url:string){
    window.location.href = url;
  }
  hayEventos(){
    console.log(this.reservasCopal.length);
    return this.reservasCopal.length !== 0;
    
  }
  abrirModal(): void {
    this.mostrarModal = true;
    console.log("Modal abierto");
  }

  cerrarModal(): void {
    this.mostrarModal = false;
    console.log("Modal cerrado");
  }
  abrirModalEdit(): void {
    this.mostrarModal = true;
    console.log("Modal abierto");
  }

  cerrarModalEdit(): void {
    this.mostrarModal = false;
    console.log("Modal cerrado");
  }
}
