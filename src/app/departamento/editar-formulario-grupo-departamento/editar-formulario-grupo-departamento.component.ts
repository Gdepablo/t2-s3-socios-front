import { Component } from '@angular/core';
  import { grupo, atributosGrupo, atributosUsuario } from './usuarios'; 
  import { NgModule } from '@angular/core';
  import { FormsModule } from '@angular/forms';
  import { OnInit } from '@angular/core';
  import { APIService } from '../ServiciosApi/services-api.service';
  import { ApiService } from '../ServiciosApi/api.service';
import { getgroups } from 'process';
import { Router } from '@angular/router';
import { ActivatedRoute } from '@angular/router';

  export interface Rol{ id:number; rol:string;} 
  export interface Usuario { id: number; nombre: string; }

  export interface Autoridades {rolId:number; usuarioId:number}
  export interface FormularioEnviar{
    nombreDeDepartamento:string;
    descripcion:string;
    autoridades:Array<Autoridades>;
  }
  export interface AutoridadesTotal{
    idUsuario:number;
    usuario:string;
    idRol:number;
    rol:string;
  }
  
  @Component({
    selector: 'app-editar-formulario-grupo-departamento',
    templateUrl: './editar-formulario-grupo-departamento.component.html',
    styleUrls: ['./editar-formulario-grupo-departamento.component.css']
  })
  export class EditarFormularioGrupoDepartamentoComponent  implements OnInit{
    inputUsuarioRol:Rol;
    idGrupo:number;
    opcionesRol:Array<Rol>;//rol
    rolDefecto:Rol = {id:0, rol:"Seleccione el Rol"};
    parametro: string = "";

    autoridadesTotal:Array<AutoridadesTotal>;// arreglo donde se guardaran las autoridades traidas y luego crear la logica para insertar o elminar 

    opcionesUsuarios:Array<Usuario>;//usuarios
    inputUsuario:Usuario;
    usuarioDefecto:Usuario = {id:0, nombre:"NINGUNO"};//usuarios 

    inputGrupoNombre:string;
    inputGrupoDescripcion:string;
    listarGrupoUsuarios: Array<any>;
    inputUsuarioNombre:string;
    
    formularioEnviarDefecto:FormularioEnviar={
      nombreDeDepartamento:"",
      descripcion:"",
      autoridades:[]
    }
  
    formularioEnviar:FormularioEnviar={
      nombreDeDepartamento:this.formularioEnviarDefecto.nombreDeDepartamento,
      descripcion: this.formularioEnviarDefecto.descripcion,
      autoridades:[]
    }
    
    grupoInformacion: any

    constructor(private router: Router, private apiService: APIService, private ApiService:ApiService, private route: ActivatedRoute ){
      this.opcionesRol = [];
      this.inputUsuarioRol = this.opcionesRol[0];

      this.opcionesUsuarios = [];
      this.inputUsuario = this.opcionesUsuarios[0];
      this.idGrupo=0;
      this.grupoInformacion = null;

      this.inputGrupoNombre=grupo.name;
      this.inputGrupoDescripcion=grupo.description;
      this.listarGrupoUsuarios=grupo.usuarios;
      this.inputUsuarioNombre="";
      console.log("Listar Usuario: ",this.listarGrupoUsuarios);
      this.autoridadesTotal=[];
      console.log("Grupo Informacion: ",this.grupoInformacion);
    }
    
    transformarArregloApi(info: any): Autoridades[] {
      // La lógica de transformación va aquí
    
      let i = 0;
      const autoridades: Autoridades[] = [];
      
      info.forEach((objeto: any) => {
        console.log("objeto: ", objeto);
        
        // Asegúrate de que autoridadesTotal[i] sea un objeto antes de asignarle propiedades
        autoridades[i] = autoridades[i] || {};
        autoridades[i].rolId = objeto.idRol;
        autoridades[i].usuarioId = objeto.idUsuario;
        i++;
      });
    
      return autoridades;
    }



    transformarArreglo(info: any): AutoridadesTotal[] {
      // La lógica de transformación va aquí
    
      let i = 0;
      const autoridadesTotal: AutoridadesTotal[] = [];
      
      info.forEach((objeto: any) => {
        console.log("objeto: ", objeto);
        
        // Asegúrate de que autoridadesTotal[i] sea un objeto antes de asignarle propiedades
        autoridadesTotal[i] = autoridadesTotal[i] || {};
    
        autoridadesTotal[i].idUsuario = objeto.usuario.id;
        autoridadesTotal[i].usuario = objeto.usuario.nombreCompleto;
        autoridadesTotal[i].idRol = objeto.rol.id;
        autoridadesTotal[i].rol = objeto.rol.rol;
    
        i++;
      });
    
      return autoridadesTotal;
    }
    //Llamado a las Apis
    ngOnInit(): void {
      this.ObtenerRolesApi();
      this.ObtenerUsuariosApi();
      this.obtenerId();
      const cantidadElementos = this.listarGrupoUsuarios.length;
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
          (data) => {
            this.grupoInformacion = data;
            console.log("Grupo(id:",idHijo,"):  ",data); 
            this.autoridadesTotal=this.transformarArreglo(data.autoridades);
            this.idGrupo=data.id;
            console.log("Transformado: ",this.autoridadesTotal);
          
          },// Maneja los datos exitosos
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
    asignarRolesYUsuarios() {
      this.formularioEnviar.autoridades = this.listarGrupoUsuarios.map(listarGrupoUsuarios => {
        const rol = this.opcionesRol.find(opcion => opcion.rol === listarGrupoUsuarios .rol);
  
        if (rol) {
          return {
            rolId: rol.id,
            usuarioId: listarGrupoUsuarios .id
          };
        } else {
          return {
            usuarioId: listarGrupoUsuarios .id,
            rolId: 0
          };
        }
      });
    }
    

    agregarUsuario(){
      if(this.inputUsuario.id !== 0 ){
        this.autoridadesTotal.push({idUsuario:this.inputUsuario.id,usuario:this.inputUsuario.nombre,idRol:this.inputUsuarioRol.id,rol:this.inputUsuarioRol.rol});
        console.log("Agregar Usuario: ", this.autoridadesTotal);
        this.resetearInputUsuario();
      }
      else{
        alert("Usuario a agregar Invalido");
      }
      
    }
    
    resetearInputUsuario(){
      this.inputUsuario = this.usuarioDefecto;
      this.inputUsuarioRol=this.rolDefecto;
    }
    eliminarUsuarioCargado(id:string){
      this.autoridadesTotal = this.autoridadesTotal.filter( usuario => usuario.usuario!== id);
      console.log("Se elimino el usuario: ", id);
      console.log("Id del grupo: ");
      console.log("Nombre del grupo: ",this.inputGrupoNombre);
      console.log("Descripcion del grupo: ",this.inputGrupoDescripcion);
      console.log("Usuarios: ",this.autoridadesTotal);
    }
    editarUsuario(usuario: atributosUsuario) {
      console.log("Id del grupo: ");
      console.log("Nombre del grupo: ",this.inputGrupoNombre);
      console.log("Descripcion del grupo: ",this.inputGrupoDescripcion);
      console.log("Usuarios: ",this.listarGrupoUsuarios);
    }

   

    listarUsuarios(){
      this.asignarRolesYUsuarios()
      return this.listarGrupoUsuarios;
    }
    enviarGrupo(){
      this.formularioEnviar.nombreDeDepartamento=this.inputGrupoNombre;
      this.formularioEnviar.descripcion=this.inputGrupoDescripcion;
      this.formularioEnviar.autoridades=this.transformarArregloApi(this.autoridadesTotal);
      console.log("DATOS PARA ENVIAR ");
      console.log("ID GRUPO :",this.idGrupo);
      console.log(this.formularioEnviar);
      this.editarGrupo(this.idGrupo,this.formularioEnviar);
      console.log("TOTALES AUTORIDADES",this.formularioEnviar.autoridades);
      this.router.navigate(['/departamentos']);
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
 
  