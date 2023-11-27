import {Component, OnInit} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {MatInputModule} from '@angular/material/input';
import {MatSelectModule} from '@angular/material/select';
import {MatFormFieldModule} from '@angular/material/form-field';
import {ApiServiceService} from '../espacios-colaborativos/servicios/api-service.service';
interface Food {
  value: string;
  viewValue: string;
}
@Component({
  selector: 'app-espacios-colaborativos',
  templateUrl: './espacios-colaborativos.component.html',
  styleUrls: ['./espacios-colaborativos.component.css'],
})
export class EspaciosColaborativosComponent implements OnInit{
  page:any;
  reservasCopal: any;
  loadding: boolean;
  infoCargada: boolean;
  seAplicoFiltro: boolean;
  //Opciones
  opcionesDepartamentos: any[];
  opcionesEstados: any[];
  opcionesTipoReserva: any;
  //Formulario
  selectDepartamento:number;
  selectEstado: number;
  selectModalidad: string;
  inputNombre: string;
  espacios : any;
  selectEspacio : number = 0;
  defaultsize : number = 6;
  defaultpage: number = 0;
  
  mostrarModal = false;
  constructor( private apiService: ApiServiceService){
    this.opcionesDepartamentos = [];
    this.opcionesEstados = [];
    this.loadding = true;
    this.infoCargada = false;
    this.loadding = true;
    this.infoCargada = false;
    this.seAplicoFiltro = false;
    this.selectDepartamento = 0;
    this.selectEstado = 0;
    this.selectModalidad = 'Por Modalidad';
    this.inputNombre = '';
  }
   
  ngOnInit(): void {
      this.getReservas();
      this.getReservasEstado();
      this.getEspaciosFisicos();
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

  //Obtener reservas API
  getReservas(){

    this.apiService.getReservas().subscribe(
      (data : any) => {
        this.page = data
        this.reservasCopal = data.content
      }
    )
  }
  getReservasEstado(){
    this.apiService.obtenerReservasEstados(
      data => {
        // Lógica para manejar los datos exitosos
        console.log('Datos de reservas estados:', data);
        this.opcionesTipoReserva=data;
        // Aquí puedes asignar los datos a una propiedad de tu componente si es necesario
      },
      () => {
        // Lógica para manejar errores
        console.log('Error al obtener reservas estados');
      }
    );
  }

  getEspaciosFisicos(){
    this.apiService.getEspacios().subscribe(
      (data : any) => this.espacios = data.content
    )
  }

  buscar(){
    if(this.selectEspacio != 0){
      this.apiService.buscarPorEspacio(this.selectEspacio, this.defaultpage,this.defaultsize).subscribe(
        (data) => {this.page = data; this.reservasCopal = data.content }
      )
    }
    else{
      this.getReservas();
    }
  }

  llamarPagina(pagina:number){
    //    this.loading = true;
    this.apiService.buscarPorEspacio(this.selectEspacio, this.defaultpage,this.defaultsize).subscribe(
      (data) => {this.page = data; this.reservasCopal = data.content }
    )
  }
}
