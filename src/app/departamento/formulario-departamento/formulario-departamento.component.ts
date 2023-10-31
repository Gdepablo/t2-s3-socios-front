import { OnInit } from '@angular/core';
import { Component } from '@angular/core';
import { APIService } from '../ServiciosApi/services-api.service';
import { catchError } from 'rxjs/operators';
import { of } from 'rxjs';

export interface Rol{ id:number; rol:string; }
export interface Grupo{ id:number; nombre:string; }
export interface Usuario { id: number; nombre: string; }

export interface Formulario{
  //Zona departamentos
  grupo:Grupo;
  nombre:string;
  descripcion:string;
  selectedImage: File | null;
  //Zona usuarios

}

@Component({
  selector: 'app-formulario-departamento',
  templateUrl: './formulario-departamento.component.html',
  styleUrls: ['./formulario-departamento.component.css']
})
export class FormularioDepartamentoComponent implements OnInit{
    opcionesRol:Array<Rol>;
    opcionesGrupoDepartamento:Array<Grupo>;
    opcionesUsuarios:Array<Usuario>;//usuarios

    grupoDefecto:Grupo = {id:0, nombre:"Seleccione el Grupo"};
    rolDefecto:Rol = {id:0, rol:"Seleccione el Rol"};
    usuarioDefecto:Usuario = {id:0, nombre:"NINGUNO"};//usuarios
    formulario:Formulario= {
      grupo:this.grupoDefecto,
      nombre:"",
      descripcion:"",
      selectedImage:null
    }


    inputUsuarioRol:Rol;
    inputUsuarioNombre:string;
    inputUsuario:Usuario;

    usuariosdepartamento:Array<any>;
    responseRoles: any[] = [];

    selectedImage: File | null = null;

    constructor(private apiService:APIService){//usuarios
      this.opcionesRol = [this.rolDefecto];
      this.opcionesGrupoDepartamento = [this.grupoDefecto];
      this.opcionesUsuarios = [this.usuarioDefecto];

      this.inputUsuarioRol = this.opcionesRol[0];
      this.inputUsuario = this.opcionesUsuarios[0];
      this.inputUsuarioNombre = "";
      this.usuariosdepartamento = [];
    }
  
    ngOnInit(): void {
      this.ObtenerRolesApi();
      this.ObtenerGruposApi();
      this.ObtenerUsuariosApi();//usuarios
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
    private ObtenerGruposApi(){
      // Llamar a la función getRoles del servicio y obtener los datos
      this.apiService.getGrupos().subscribe(
        (data:any) => {
          // Aquí asumes que data es un array de objetos con propiedades 'value' y 'label'
          this.opcionesGrupoDepartamento = this.opcionesGrupoDepartamento.concat(data);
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
    public inicializarFormulario(){
      this.formulario = {
        grupo:this.opcionesGrupoDepartamento[0],
        nombre:"",
        descripcion:"",
        selectedImage:null
      }
    }
    

    public listarUsuarios(){
      return this.usuariosdepartamento;
    }

    //Metodos para cargar los usuarios
    public resetearInputUsuario(){
      this.inputUsuarioNombre = "";
      this.inputUsuarioRol = this.opcionesRol[0];
    }
    public agregarUsuario(){
      this.usuariosdepartamento.push({name:this.inputUsuarioNombre, rol:this.inputUsuarioRol});
      this.resetearInputUsuario();
    }
    public eliminarUsuarioCargado(id:string){
      this.usuariosdepartamento = this.usuariosdepartamento.filter(usuario => usuario.name !== id);
      console.log("Se elimino el usuario: ", id);
    }

    //Metodos para la imagen formulario
    public onFileSelected(event: any) {
      const file = event.target.files[0];
      this.formulario.selectedImage = file;
    }
  
    public getSelectedImageURL() {
      if (this.formulario.selectedImage) {
        return URL.createObjectURL(this.formulario.selectedImage);
      }
      return null;
    }
}
