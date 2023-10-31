import { Component } from '@angular/core';
//import { Rol, roles } from './roles';
import { OnInit } from '@angular/core';
import { APIService } from '../ServiciosApi/services-api.service';
import { catchError } from 'rxjs/operators';
import { of } from 'rxjs';

export interface Rol{ id:number; rol:string; }
export interface Grupo{ id:number; nombre:string;descripcion:string; }
export interface Formulario{
  //Zona departamentos
  grupo:Grupo;
  selectedImage: File | null;
  //Zona usuario
  usuariosGrupo:Array<any>;
}



// Accede a los datos del arreglo roles
console.log("Arreglo");


@Component({
  selector: 'app-formulario-grupo-departamento',
  templateUrl: './formulario-grupo-departamento.component.html',
  styleUrls: ['./formulario-grupo-departamento.component.css']
})
export class FormularioGrupoDepartamentoComponent {

  
  opcionesRol:Array<Rol>;
  rolDefecto:Rol = {id:0, rol:"Seleccione el Rol"};
  inputUsuarioNombre:string;
  inputUsuarioRol:Rol;

  usuariosDepartamento:Array<any>;

  inputGrupoNombre:string;
  inputGrupoDescripcion:string;

  grupoDefecto:Grupo = {id:0, nombre:"Seleccione el Grupo",descripcion:"Descrip"};
  formulario:Formulario= {
    grupo:this.grupoDefecto,
    selectedImage:null,
    usuariosGrupo:[]
  }

  constructor(private apiService:APIService) {
    this.opcionesRol = [this.rolDefecto];
    this.inputUsuarioNombre = " ";
    this.usuariosDepartamento = [];
    this.inputGrupoDescripcion=" ";
    this.inputGrupoNombre=" ";
    this.inputUsuarioRol = this.opcionesRol[0];

  }
  ngOnInit(): void {
    this.ObtenerRolesApi();
  }
  private ObtenerRolesApi(){
    // Llamar a la función getRoles del servicio y obtener los datos
    this.apiService.getRoles().subscribe(
      (data:any) => {
        // Aquí asumes que data es un array de objetos con propiedades 'value' y 'label'
        this.opcionesRol = this.opcionesRol.concat(data);
      },
      (error:any) => {
        console.error('Error al obtener opciones:', error);
      }
    );
  }

  listarUsuarios(){
    return this.usuariosDepartamento;
  }

  resetearInputUsuario(){
    this.inputUsuarioNombre = "";
    this.inputUsuarioRol = this.opcionesRol[0];
  }

  agregarUsuario(){
    this.usuariosDepartamento.push({name:this.inputUsuarioNombre, rol:this.inputUsuarioRol});
    this.resetearInputUsuario();
  }

  eliminarUsuarioCargado(id:string){
    this.usuariosDepartamento = this.usuariosDepartamento.filter(usuario => usuario.name !== id);
    console.log("Se elimino el usuario: ", id);
  }

  enviarGrupo(){
    console.log("DATOS PARA ENVIAR ");
    this.formulario.grupo.nombre=this.inputGrupoNombre;
    this.formulario.grupo.descripcion=this.inputGrupoDescripcion;
    this.formulario.selectedImage=null;
    this.formulario.usuariosGrupo=this.usuariosDepartamento;
    console.log(this.formulario)

  }
  
}

