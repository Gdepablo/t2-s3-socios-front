import { OnInit } from '@angular/core';
import { Component } from '@angular/core';
import { APIService } from '../ServiciosApi/services-api.service';
import { ApiService } from '../ServiciosApi/api.service';
import { ActivatedRoute } from '@angular/router';

export interface Rol{ id:number; rol:string; }
export interface Grupo{ id:number; nombre:string; }
export interface Usuario { id: number; nombre: string; }
export interface Autoridad {rolId:number; usuarioId:number;}
export interface Formulario{
  //Zona departamentos
  urlIcono:string;
  grupo:Grupo;
  nombreDeDepartamento:string;
  descripcion:string;
  //Zona usuarios
  autoridades:Autoridad[];
}

@Component({
  selector: 'app-formulario-departamento',
  templateUrl: './formulario-departamento.component.html',
  styleUrls: ['./formulario-departamento.component.css']
})
export class FormularioDepartamentoComponent implements OnInit{
    icono : any;
    urlBase : string;
    opcionesRol:Array<Rol>;
    opcionesGrupoDepartamento:Array<Grupo>;
    opcionesUsuarios:Array<Usuario>;//usuarios
    idGrupo: number = 0;

    grupoDefecto:Grupo = {id:0, nombre:"NINGUNO"};
    rolDefecto:Rol = {id:0, rol:"NINGUNO"};
    usuarioDefecto:Usuario = {id:0, nombre:"NINGUNO"};//usuarios

    formulario:Formulario= {
      urlIcono:"",
      grupo:this.grupoDefecto,
      nombreDeDepartamento:"",
      descripcion:"",
      autoridades:[]
    }


    inputUsuarioRol:Rol;
    inputUsuario:Usuario;

    usuariosdepartamento:Array<any>;
    responseRoles: any[] = [];

    selectedImage: File | null = null;

    constructor(private apiService:APIService, private route: ActivatedRoute, private api: ApiService){//usuarios
      this.opcionesRol = [this.rolDefecto];
      this.opcionesGrupoDepartamento = [this.grupoDefecto];
      this.opcionesUsuarios = [this.usuarioDefecto];

      this.inputUsuarioRol = this.opcionesRol[0];
      this.inputUsuario = this.opcionesUsuarios[0];
      this.usuariosdepartamento = [];

      this.urlBase = 'https://acc-squad-m1s2-back-dev.dds.disilab.cpci.org.ar';
    }
  
    ngOnInit(): void {
      this.obtenerId();
      this.ObtenerRolesApi();
      this.ObtenerGruposApi();
      this.ObtenerUsuariosApi();//usuarios
    }
    asignarGrupo(){
      this.formulario.grupo = this.buscarPosicionPorId(this.idGrupo);
    }
    buscarPosicionPorId(idBuscado:number) {
      for (let i = 0; i < this.opcionesGrupoDepartamento.length; i++) {
        if (this.opcionesGrupoDepartamento[i].id === idBuscado) {
          return this.opcionesGrupoDepartamento[i]; // Se encontró el objeto con el ID, se devuelve su posición
        }
      }
      return this.opcionesGrupoDepartamento[0]; // No se encontró el objeto con el ID, se devuelve 0
    }
    private obtenerId(){
      this.route.paramMap.subscribe(params => {
        let id = params.get('id'); 
        this.idGrupo = id === null? 0 : parseInt(id);
        console.log("Parametro: ", this.idGrupo);
      });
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
          //console.log(this.opcionesGrupoDepartamento);
          this.asignarGrupo();
        }
      );
      this.asignarGrupo();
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
        urlIcono:"",
        grupo:this.opcionesGrupoDepartamento[0],
        nombreDeDepartamento:"",
        descripcion:"",
        autoridades:[]
      }
    }
    

    public listarUsuarios(){
      return this.usuariosdepartamento;
    }

    //Metodos para cargar los usuarios
    public resetearInputUsuario(){
      this.inputUsuarioRol = this.opcionesRol[0];
      this.inputUsuario = this.opcionesUsuarios[0];
    }
    public agregarUsuario(){
      if(this.inputUsuario.id !== 0 ){
        this.usuariosdepartamento.push({usuario:this.inputUsuario, rol:this.inputUsuarioRol});
        this.resetearInputUsuario();        
      }
      else{
        alert("Usuario a agregar Invalido");
      }

    }
    public eliminarUsuarioCargado(id:number){
      this.usuariosdepartamento = this.usuariosdepartamento.filter(usuario => usuario.usuario.id !== id);
      console.log("Se elimino el usuario: ", id);
    }

    //Metodos para la imagen formulario
    public onFileSelected(event: any) {
      this.icono = event.target.files[0];
    }
  
    public getSelectedImageURL() {
      if (this.icono) {
        return URL.createObjectURL(this.icono);
      }
      return null;
    }
    redirecionar(url:string){
      window.location.href = url;
    }
    enviarFormulario(){
      this.formulario.autoridades = this.usuariosdepartamento;
      if(this.formulario.nombreDeDepartamento === "" || this.formulario.descripcion===""){
        alert("Se deben completar los campos: Nombre, Descripcion");
      }
      else{
        this.formulario.autoridades = this.usuariosdepartamento.map((autoridad)=>({usuarioId:autoridad.usuario.id, rolId: autoridad.rol.id}));
        const {urlIcono, nombreDeDepartamento, descripcion, autoridades} = this.formulario;
        let enviar = {urlIcono, nombreDeDepartamento, descripcion, autoridades};
        console.log(enviar);
        
        this.api.crearDepartamento(
          this.idGrupo,
          enviar,
          (response) => { 
            let id = response.id;
            let iconoAEnviar = {icono : this.icono};
            const formData = new FormData();
            formData.append('icono', this.icono);
            this.api.agregarIcono(id, formData );
            console.log('Departamento creado exitosamente', response); 
            this.redirecionar("/departamentos/ver-departamento/" + id);
          },// Puedes realizar acciones adicionales en caso de éxito
          (error) => { console.error('Error al crear el departamento', error); }// Puedes manejar el error de la manera que desees
        );
      }
      
    }

    

}
/*
{
    "icono": "icono",
    "nombreDeDepartamento": "Ambiente",
    "descripcion": "Descripcion de subdepartamento",
    "autoridades": [
        {
            "rolId": 1,
            "usuarioId": 1
        },
        {
            "rolId": 3,
            "usuarioId": 2
        }
    ]
}

*/