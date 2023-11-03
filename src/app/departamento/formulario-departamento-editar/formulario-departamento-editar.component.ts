import { Usuario } from './../formulario-departamento/formulario-departamento.component';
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
  urlBase = 'https://acc-squad-m1s2-back-dev.dds.disilab.cpci.org.ar';
  usuarioDefecto = {id:0, nombre: "NINGUNO"};
  opcionesRol:Array<Rol>;
  opcionesUsuarios:any;
  grupoDefecto:Grupo = {id:0, nombre:"Seleccione el Grupo"};
  rolDefecto:Rol = {id:0, rol:"Seleccione el Rol"};
  subDepartamento: any | null = null;
  parametro: string = "";
  /*##############3#### */
  selectedImage: any;
  responseRoles: any[] = [];
  usuariosAsociados:any[];
  autoridades:any[];
  
  editar: boolean;
  selectedUser: any;
  selectedAutoridadUser: any;
  selectedAutoridadRol: any;
  imagenCargada:boolean;

  constructor(private apiService:APIService, private route: ActivatedRoute, private api: ApiService){
    this.opcionesRol = [];
    this.autoridades = [];
    this.usuariosAsociados = [];
    this.selectedImage = null;
    this.selectedUser = this.usuarioDefecto;
    this.opcionesUsuarios = [];
    this.selectedAutoridadUser = this.usuarioDefecto;
    this.selectedAutoridadRol = this.rolDefecto;
    this.editar = false;
    this.imagenCargada = false;
  }

  ngOnInit(): void {
    this.obtenerId();
    this.ObtenerUsuarios();
    this.ObtenerRolesApi();
  }
  private obtenerId(){
    this.route.paramMap.subscribe(params => {
      let id = params.get('id');
      this.parametro = id? id: "" ; // 'id' es el nombre del parámetro definido en la ruta
      console.log("Parametro: ", this.parametro);
    });
    this.ObtenerSubDepartamento(parseInt(this.parametro));
  }
    //usuarios
    private ObtenerUsuarios(){
      this.api.getUsuarios(
        (data) => { this.opcionesUsuarios = this.opcionesUsuarios.concat(data);},// Maneja los datos exitosos
        (error) => { console.error(error); }// Maneja el error (opcional)
      );
    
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
  public editarAutoridad(){
    this.editar = !this.editar;
  }
  public agregarUsuario(){
    if(this.selectedUser.id !== 0){
      this.usuariosAsociados.push(this.selectedUser);
      this.selectedUser = this.usuarioDefecto;
    }
  }

  public filtrarUsuario(id: number){
    this.usuariosAsociados = this.usuariosAsociados.filter( user => user.id !== id);
  }

  public agregarAutoridad(){
    if(this.selectedAutoridadRol.id !== 0 && this.selectedAutoridadUser.id !== 0){
      this.autoridades.push({usuario: this.selectedAutoridadUser, rol: this.selectedAutoridadRol});
      this.selectedAutoridadRol = this.rolDefecto;
      this.selectedAutoridadUser = this.usuarioDefecto;
    }
  }
  filtrarAutoridad(id:number){
    this.autoridades = this.autoridades.filter( autoridad => autoridad.usuario.id !== id);
  }


  //Metodos para la imagen formulario
  public onFileSelected(event: any) {
    const file = event.target.files[0];
    this.selectedImage = file;
  }

  public getSelectedImageURL() {
    if (this.selectedImage) {
      let url = URL.createObjectURL(this.selectedImage);
      console.log("se cargo la imagen");
      return url;
    }
    else{
      return this.urlBase + this.subDepartamento.icono;
    }
  }
  
  private setearAutoridades(){
    let dep_auto = this.subDepartamento.autoridades;
    this. autoridades = dep_auto.map((autoridad: any) => (
      {rol: {id: autoridad.rol.id, rol:autoridad.rol.rol}, usuario: {id: autoridad.usuario.id, nombre: autoridad.usuario.nombre}}
      )
    );
  }
  private ObtenerSubDepartamento(idHijo: number){
    // Llamar a la función getRoles del servicio y obtener los datos
      this.api.getMicroDepartamento(
        idHijo,
        (data) => { this.subDepartamento = data;  console.log(data); this.setearAutoridades(); this.setearUsuarioAsignados();},// Maneja los datos exitosos
        (error) => { console.error(error); }// Maneja el error (opcional)
      );
    
    }
  private setearUsuarioAsignados(){
    let usuarios = this.subDepartamento.usuariosAsignados;
    this.usuariosAsociados = usuarios.map((user: any) => ({
      id: user.id, nombre: user.nombre
    }));
  }

  public editarDepartamento(){
    
    const formulario = {
      icono: this.subDepartamento.icono,
      nombreDeDepartamento: this.subDepartamento.nombreDeDepartamento,
      descripcion: this.subDepartamento.descripcion,
      autoridades: this.autoridades.map(autoridad => ({rolId: autoridad.rol.id, usuarioId: autoridad.usuario.id})),
      usuariosAsociados: this.usuariosAsociados.map(user => user.id)
    }
    console.log(formulario);
    this.api.editarDepartamento(parseInt(this.parametro), formulario,
    (data) => { 
      let id = data.id;
      
      const formData = new FormData();
      formData.append('icono', this.selectedImage);
      this.api.agregarIcono(id, formData );
      console.log(data); 
      this.redirecionar("/departamentos/ver-departamento/" + this.parametro)},
    (error) => { console.error(error); }
    );

  }

  redirecionar(url:string){
    window.location.href = url;
  }

  public regresarDepartamentos(){
    window.location.href = "/departamentos";
  }
}
/*
{
    "icono": "icono",
    "nombreDeDepartamento": "SubDepartamento tecnico CAMBIADO",
    "descripcion": "SubDepartamento tecnico CAMBIADO",
    "autoridades": [
        {
            "rolId" : 2,
            "usuarioId" : 2
        }
    ],
    "usuariosAsociados": [4,1]
}
 */