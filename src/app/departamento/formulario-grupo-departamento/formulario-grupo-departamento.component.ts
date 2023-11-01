import { Component } from '@angular/core';
//import { Rol, roles } from './roles';
import { OnInit } from '@angular/core';
import { APIService } from '../ServiciosApi/services-api.service';
import { catchError } from 'rxjs/operators';
import { of } from 'rxjs';

<<<<<<< HEAD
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
=======
export interface Rol{ id:number; rol:string;} 
export interface Usuario { id: number; nombre: string; }
export interface Autoridades {rolId:number; usuarioId:number}

export interface FormularioEnviar{
  nombreDeDepartamento:string;
  descripcion:string;
  autoridades:Array<Autoridades>;
}
>>>>>>> 56fb9dc794dc905fc2530997c6b0175089816e87


@Component({
  selector: 'app-formulario-grupo-departamento',
  templateUrl: './formulario-grupo-departamento.component.html',
  styleUrls: ['./formulario-grupo-departamento.component.css']
})
<<<<<<< HEAD
export class FormularioGrupoDepartamentoComponent {

  
=======
export class FormularioGrupoDepartamentoComponent implements OnInit {
>>>>>>> 56fb9dc794dc905fc2530997c6b0175089816e87
  opcionesRol:Array<Rol>;
  opcionesUsuarios:Array<Usuario>;//usuarios

  inputGrupoNombre:string;
  inputGrupoDescripcion:string;

  inputUsuarioNombre:string;
  inputUsuarioRol:Rol;

  usuariosDepartamento:Array<any>;

  usuarioDefecto:Usuario = {id:0, nombre:"NINGUNO"};//usuarios 
  rolDefecto:Rol = {id:0, rol:"Seleccione el Rol"};

<<<<<<< HEAD
  grupoDefecto:Grupo = {id:0, nombre:"Seleccione el Grupo",descripcion:"Descrip"};
  formulario:Formulario= {
    grupo:this.grupoDefecto,
    selectedImage:null,
    usuariosGrupo:[]
=======
  formularioEnviarDefecto:FormularioEnviar={
    nombreDeDepartamento:"nombre",
    descripcion:"",
    autoridades:[]
  }

  formularioEnviar:FormularioEnviar={
    nombreDeDepartamento:this.formularioEnviarDefecto.nombreDeDepartamento,
    descripcion: this.formularioEnviarDefecto.descripcion,
    autoridades:[]
>>>>>>> 56fb9dc794dc905fc2530997c6b0175089816e87
  }

  constructor(private apiService:APIService) {
    
    this.opcionesRol = [this.rolDefecto];
    this.inputUsuarioNombre = " ";
    this.usuariosDepartamento = [];
    this.inputGrupoDescripcion=" ";
    this.inputGrupoNombre=" ";
    this.inputUsuarioRol = this.opcionesRol[0];

    this.opcionesUsuarios = [this.usuarioDefecto];
   

    this.inputGrupoNombre=" ";
    this.inputGrupoDescripcion=" ";

    this.inputUsuarioNombre ="";
    this.inputUsuarioRol = this.opcionesRol[0];
    this.inputUsuario = this.opcionesUsuarios[0];
   
    this.usuariosDepartamento = [];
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
    this.inputUsuario = this.usuarioDefecto;
    this.inputUsuarioRol=this.rolDefecto;
  }

  agregarUsuario(){
<<<<<<< HEAD
    this.usuariosDepartamento.push({name:this.inputUsuarioNombre, rol:this.inputUsuarioRol});
=======
    this.usuariosDepartamento.push({name:this.inputUsuario.nombre, rol:this.inputUsuarioRol});
    console.log(this.inputUsuarioRol.rol);
    console.log("Opciones rol: ",this.opcionesRol);
    console.log("Opciones rol - id : ",this.inputUsuarioRol.id);
    console.log("lISTA:",this.inputUsuarioRol);
    console.log(this.usuariosDepartamento);
    
    this.formularioEnviar.autoridades.push({rolId:this.inputUsuarioRol.id, usuarioId:this.inputUsuario.id});
    console.log(this.formularioEnviar.autoridades);
>>>>>>> 56fb9dc794dc905fc2530997c6b0175089816e87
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

