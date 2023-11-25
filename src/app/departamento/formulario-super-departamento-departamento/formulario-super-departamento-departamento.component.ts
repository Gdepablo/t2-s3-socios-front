import { Component } from '@angular/core';
import { OnInit } from '@angular/core';
import { APIService } from '../ServiciosApi/services-api.service';
import { ModalInfoComponent } from '../modal-info/modal-info.component'; 
import { NgModule } from '@angular/core';
import { ApiService } from '../ServiciosApi/api.service';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';


export interface Rol{ id:number; rol:string;} 
export interface Usuario { id: number; nombre: string; }

export interface Autoridades {rolId:number; usuarioId:number}
export interface FormularioEnviar{
  nombreDeDepartamento:string;
  descripcion:string;
  autoridades:Array<Autoridades>;
}


@Component({
  selector: 'app-formulario-super-departamento-departamento',
  templateUrl: './formulario-super-departamento-departamento.component.html',
  styleUrls: ['./formulario-super-departamento-departamento.component.css']
})
export class FormularioSuperDepartamentoDepartamentoComponent implements OnInit  {
  formulario = {};
  opcionesRol:Array<Rol>;//rol
  opcionesUsuarios:Array<Usuario>;//usuarios

  inputGrupoNombre:string;
  inputGrupoDescripcion:string;
  inputUsuarioNombre:string;

  inputUsuarioRol:Rol;
  inputUsuario:Usuario;

  usuariosDepartamento:Array<any>;

  usuarioDefecto:Usuario = {id:0, nombre:"NINGUNO"};//usuarios 
  rolDefecto:Rol = {id:0, rol:"Seleccione el Rol"};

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

  constructor(private apiService:APIService,private api: ApiService, private router: Router,private toastr: ToastrService) {
    
    this.opcionesRol = [];
    this.opcionesUsuarios = [];
   

    this.inputGrupoNombre="";
    this.inputGrupoDescripcion="";
    this.inputUsuarioNombre ="";

    this.inputUsuarioRol = this.opcionesRol[0];
    this.inputUsuario = this.opcionesUsuarios[0];
   
    this.usuariosDepartamento = [];
  }
  ngOnInit(): void {
    this.ObtenerUsuariosApi();
    this.ObtenerRolesApi();
  }
  
  private ObtenerRolesApi(){
    // Llamar a la función getRoles del servicio y obtener los datos
    this.apiService.getRoles().subscribe(
      (data:any) => {
        // Aquí asumes que data es un array de objetos con propiedades 'value' y 'label'
        this.opcionesRol = this.opcionesRol.concat(data);
        
        console.log("Exito en obtener roles");
        console.log(this.opcionesRol);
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
        console.log("Exito en obtener usuarios");
        console.log(this.opcionesUsuarios);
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
    if(this.inputUsuario && this.inputUsuario.id !== 0 ){
      this.usuariosDepartamento.push({usuario:this.inputUsuario, rol:this.inputUsuarioRol});
      console.log("lISTA:",this.inputUsuarioRol);
      console.log("Usuarios Departamentos: ",this.usuariosDepartamento);
      this.formularioEnviar.autoridades.push({rolId:this.inputUsuarioRol.id, usuarioId:this.inputUsuario.id});
      this.resetearInputUsuario();        
    }
    else{
      alert("Usuario a agregar Invalido");
    }
    
  }

  eliminarUsuarioCargado(id:string){
    this.usuariosDepartamento = this.usuariosDepartamento.filter(usuario => usuario.name !== id);
    console.log("Se elimino el usuario: ", id);
  }

  enviarGrupo(){
    if (this.inputGrupoNombre.trim() === '' || this.inputGrupoDescripcion.trim() === '') {
      alert('Por favor, completa todos los campos.');
      return;
    }else{
      // Lógica para enviar el formulario si los campos no están vacíos
    // Puedes realizar aquí la lógica de envío de datos al servidor, etc.
    console.log('Formulario enviado con éxito.');
    console.log("DATOS PARA ENVIAR ");
    this.formularioEnviar.nombreDeDepartamento=this.inputGrupoNombre;
    this.formularioEnviar.descripcion=this.inputGrupoDescripcion;
    console.log(this.formularioEnviar);
    this.mostrarVentanaExitoYRedirigir();
    const grupoData =this.formularioEnviar; 
    // Llama a la función crearGrupo del servicio
    this.api.crearGrupo(grupoData, response => {
      // Esta función se ejecutará cuando la solicitud sea exitosa
      console.log('Grupo creado/enviado con éxito:', response);
      // Aquí puedes realizar cualquier acción adicional después de la creación del grupo.
    }, error => {
      // Esta función se ejecutará si ocurre un error en la solicitud
      console.error('Error al crear el grupo:', error);
      // Aquí puedes manejar el error de acuerdo a tus necesidades.
    }); 
    }

    
  }
  
  mostrarVentanaExitoYRedirigir() {
    // Muestra una notificación de éxito
    this.toastr.success('Operación exitosa', 'Éxito');
  
    // Redirección a la ruta después de un breve retraso (ajusta el tiempo según tus necesidades)
    setTimeout(() => {
      this.router.navigate(['/departamentos']); // Reemplaza 'ruta-de-destino' con la ruta a la que deseas redirigir
    }, 2000); // Redirección después de 3 segundos (ajusta el tiempo según tus necesidades)
  }
  
  
  
  
  
  
  
  
  
  
  

}
