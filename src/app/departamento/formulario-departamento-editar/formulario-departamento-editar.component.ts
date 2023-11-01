import { OnInit } from '@angular/core';
import { Component } from '@angular/core';
import { APIService } from '../ServiciosApi/services-api.service';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../ServiciosApi/api.service';

export interface Rol{ id:number; rol:string; }
export interface Grupo{ id:number; nombre:string; }
export interface Formulario{
  //Zona departamentos
  grupo:Grupo;
  nombre:string;
  descripcion:string;
  selectedImage: File | null;
  //Zona usuarios

}

@Component({
  selector: 'app-formulario-departamento-editar',
  templateUrl: './formulario-departamento-editar.component.html',
  styleUrls: ['./formulario-departamento-editar.component.css']
})
export class FormularioDepartamentoEditarComponent implements OnInit{
  opcionesRol:Array<Rol>;
  opcionesGrupoDepartamento:Array<Grupo>;
  grupoDefecto:Grupo = {id:0, nombre:"Seleccione el Grupo"};
  rolDefecto:Rol = {id:0, rol:"Seleccione el Rol"};
  subDepartamento: any | null = null;
  parametro: string = "";
  /*##############3#### */
  formulario:Formulario= {
    grupo:this.grupoDefecto,
    nombre:"",
    descripcion:"",
    selectedImage:null
  }


  inputUsuarioRol:Rol;
  inputUsuarioNombre:string;

  usuariosdepartamento:Array<any>;
  responseRoles: any[] = [];

  
  constructor(private apiService:APIService, private route: ActivatedRoute, private api: ApiService){
    this.opcionesRol = [this.rolDefecto];
    this.opcionesGrupoDepartamento = [this.grupoDefecto];

    this.inputUsuarioRol = this.opcionesRol[0];
    this.inputUsuarioNombre = "";
    this.usuariosdepartamento = [];
  }

  ngOnInit(): void {
    this.obtenerId();
    this.ObtenerRolesApi();
    this.ObtenerGruposApi();
  }
  private obtenerId(){
    this.route.paramMap.subscribe(params => {
      let id = params.get('id');
      this.parametro = id? id: "" ; // 'id' es el nombre del parámetro definido en la ruta
      console.log("Parametro: ", this.parametro);
    });
    this.ObtenerSubDepartamento(parseInt(this.parametro));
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

  private ObtenerSubDepartamento(idHijo: number){
    // Llamar a la función getRoles del servicio y obtener los datos
      this.api.getMicroDepartamentos(
        idHijo,
        (data) => { this.subDepartamento = data; console.log(data);},// Maneja los datos exitosos
        (error) => { console.error(error); }// Maneja el error (opcional)
      );
    
    }

}
