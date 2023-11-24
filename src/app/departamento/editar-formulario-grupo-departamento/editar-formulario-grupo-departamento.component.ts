  import { Component } from '@angular/core';
  import { grupo, atributosGrupo, atributosUsuario } from './usuarios'; 
  import { NgModule } from '@angular/core';
  import { FormsModule } from '@angular/forms';
  import { OnInit } from '@angular/core';
  import { APIService } from '../ServiciosApi/services-api.service';
  import { ApiService } from '../ServiciosApi/api.service';
import { getgroups } from 'process';
import { ActivatedRoute } from '@angular/router';

  export interface Rol{ id:number; rol:string;} 
  export interface Usuario { id: number; nombre: string; }

  export interface Autoridades {rolId:number; usuarioId:number}
  export interface FormularioEnviar{
    nombreDeDepartamento:string;
    descripcion:string;
    //autoridades:Array<Autoridades>;
  }
 

  @Component({
    selector: 'app-editar-formulario-grupo-departamento',
    templateUrl: './editar-formulario-grupo-departamento.component.html',
    styleUrls: ['./editar-formulario-grupo-departamento.component.css']
  })
  export class EditarFormularioGrupoDepartamentoComponent  implements OnInit{
    inputUsuarioRol:Rol;
    opcionesRol:Array<Rol>;//rol
    rolDefecto:Rol = {id:0, rol:"Seleccione el Rol"};
    parametro: string = "";

    opcionesUsuarios:Array<Usuario>;//usuarios
    inputUsuario:Usuario;
    usuarioDefecto:Usuario = {id:0, nombre:"NINGUNO"};//usuarios 
    
    inputGrupoNombre:string;
    inputGrupoDescripcion:string;

    autoridades:any[];
    formularioEnviarDefecto:FormularioEnviar={
      nombreDeDepartamento:"",
      descripcion:"",
      //autoridades:[]
    }
  
    formularioEnviar:FormularioEnviar={
      nombreDeDepartamento:this.formularioEnviarDefecto.nombreDeDepartamento,
      descripcion: this.formularioEnviarDefecto.descripcion,
      //autoridades:[]
    }
    
    grupoInformacion: any

    constructor(private apiService: APIService, private ApiService:ApiService, private route: ActivatedRoute ){
      this.opcionesRol = [];
      this.inputUsuarioRol = this.opcionesRol[0];

      this.opcionesUsuarios = [];
      this.inputUsuario = this.opcionesUsuarios[0];

      this.grupoInformacion = null;

      this.inputGrupoNombre=grupo.name;
      this.inputGrupoDescripcion=grupo.description;

      this.autoridades = [];
    }


    //Llamado a las Apis
    ngOnInit(): void {
      this.ObtenerRolesApi();
      this.ObtenerUsuariosApi();
      this.obtenerId();
      //const cantidadElementos = this.listarGrupoUsuarios.length;
    }

    private obtenerId(){
      this.route.paramMap.subscribe(params => {
        let id = params.get('id');
        this.parametro = id? id: "" ; // 'id' es el nombre del parámetro definido en la ruta
        console.log("mi grupo id: ", this.parametro);
      });
      this.ObtenerGrupo(parseInt(this.parametro));

    }
    private ObtenerGrupo(idHijo: number){
      // Llamar a la función getRoles del servicio y obtener los datos
        this.ApiService.getGrupo(
          idHijo,
          (data) => { this.grupoInformacion = data; 
            this.setearAutoridades();
            console.log("Grupo: ",data); },// Maneja los datos exitosos
          (error) => { console.error(error); }// Maneja el error (opcional)
        );
      
    }
    private ObtenerRolesApi(){
      // Llamar a la función getRoles del servicio y obtener los datos
      this.apiService.getRoles().subscribe(
        (data:any) => {
          // Aquí asumes que data es un array de objetos con propiedades 'value' y 'label'
          this.opcionesRol = this.opcionesRol.concat(data);
          console.log("ObtenerRolesApi: ",this.opcionesRol);
        },
        (error:any) => {
          console.error('Error al obtener opciones:', error);
        }
      );
    }
      //usuarios
    private ObtenerUsuariosApi(){
      // Llamar a la función getRoles del servicio y obtener los datos
      this.apiService.getUsuarios().subscribe(
        (data:any) => {
          // Aquí asumes que data es un array de objetos con propiedades 'value' y 'label'
          this.opcionesUsuarios = this.opcionesUsuarios.concat(data);
        
        },
        (error:any) => {
        console.error('Error al obtener opciones:', error);
        } 
      );
    }

    //Funcion me permite  agregar los usuarios de grupo.autoridades a formularioEnviar.autoridades 
    //siguiendo los parametros de rolId y usuarioID
    // asignarRolesYUsuarios() {
    //   this.formularioEnviar.autoridades = this.listarGrupoUsuarios.map(listarGrupoUsuarios => {
    //     const rol = this.opcionesRol.find(opcion => opcion.rol === listarGrupoUsuarios .rol);
  
    //     if (rol) {
    //       return {
    //         rolId: rol.id,
    //         usuarioId: listarGrupoUsuarios .id
    //       };
    //     } else {
    //       return {
    //         usuarioId: listarGrupoUsuarios .id,
    //         rolId: 0
    //       };
    //     }
    //   });
    // }

    private setearAutoridades(){
      let grupo_autoridades = this.grupoInformacion.autoridades;
      this.autoridades = grupo_autoridades.map((autoridad: any) => (
        {rol: {id: autoridad.rol.id, rol:autoridad.rol.rol}, usuario: {id: autoridad.usuario.id, nombre: autoridad.usuario.nombreCompleto}, id : autoridad.id}
        )
      );
    }
    

    // agregarUsuario(){
    //   if(this.inputUsuario.id !== 0 ){
    //     this.listarGrupoUsuarios.push({id:this.listarGrupoUsuarios.length+1 ,rol:this.inputUsuarioRol.rol,nombre:this.inputUsuario.nombre});
    //     console.log("lISTA ROL :",this.inputUsuarioRol);
    //     console.log("Usuarios Departamentos: ",this.listarGrupoUsuarios);
    //     this.formularioEnviar.autoridades.push({rolId:this.inputUsuarioRol.id, usuarioId:this.inputUsuario.id});        
    //     console.log("Autoridades a Enviar: ",this.formularioEnviar.autoridades);
    //     this.resetearInputUsuario();
    //   }
    //   else{
    //     alert("Usuario a agregar Invalido");
    //   }
      
    // }

    
  public agregarAutoridad(){
    if(this.inputUsuario.id !== 0 && this.inputUsuarioRol.id !== 0){
      
      this.ApiService.agregarAutoridadAGrupo(parseInt(this.parametro),this.inputUsuario.id, this.inputUsuarioRol.id).subscribe({
        next: (v) => {
          this.autoridades.push({usuario: this.inputUsuario, rol: this.inputUsuarioRol, id : v.id})
          this.resetearInputUsuario();
        }
      });
    }
  }
    
    resetearInputUsuario(){
      this.inputUsuario = this.usuarioDefecto;
      this.inputUsuarioRol=this.rolDefecto;
    }
    // eliminarUsuarioCargado(id:string){
    //   this.listarGrupoUsuarios = this.listarGrupoUsuarios.filter( usuario => usuario.nombre !== id);
    //   console.log("Se elimino el usuario: ", id);
    //   console.log("Id del grupo: ");
    //   console.log("Nombre del grupo: ",this.inputGrupoNombre);
    //   console.log("Descripcion del grupo: ",this.inputGrupoDescripcion);
    //   console.log("Usuarios: ",this.listarGrupoUsuarios);
    // }
    
    editarUsuario(usuario: atributosUsuario) {
      console.log("Id del grupo: ");
      console.log("Nombre del grupo: ",this.inputGrupoNombre);
      console.log("Descripcion del grupo: ",this.inputGrupoDescripcion);
    }

    eliminarAutoridad(id:number){
      this.ApiService.eliminarAutoridad(id).subscribe({
        next: (v) => {
          this.autoridades = this.autoridades.filter( autoridad => autoridad.id !== id);
        }
      });
    }  

    // listarUsuarios(){
    //   this.asignarRolesYUsuarios()
    //   return this.listarGrupoUsuarios;
    // }
    enviarGrupo(){
      console.log("DATOS PARA ENVIAR ");
      this.formularioEnviar.nombreDeDepartamento=this.grupoInformacion.nombreDeDepartamento;
      this.formularioEnviar.descripcion=this.grupoInformacion.descripcion;
      console.log(this.formularioEnviar);
      this.editarGrupo(1,this.formularioEnviar)
    }

    editarGrupo(id: number, data: any) {
      this.ApiService.editarGrupo(id, data, this.successCallback, this.errorCallback);
    }
  
    successCallback(response: any) {
      console.log("Se hizo un put exitosamente");
    }
  
    errorCallback(error: any) {
      console.log("No se pudo hacer el put:ERROR");
    }
  }
 
  