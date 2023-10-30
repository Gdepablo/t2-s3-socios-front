import { OnInit } from '@angular/core';
import { Component } from '@angular/core';
import { ServicesApiService } from '../ServiciosApi/services-api.service';
import { catchError } from 'rxjs/operators';
import { of } from 'rxjs';

interface Rol{ id:number; rol:string; }
interface Grupo{ id:number; name:string; }

@Component({
  selector: 'app-formulario-departamento',
  templateUrl: './formulario-departamento.component.html',
  styleUrls: ['./formulario-departamento.component.css']
})
export class FormularioDepartamentoComponent implements OnInit{
    opcionesRol:Array<Rol>;
    opcionesGrupoDepartamento:Array<Grupo>;
    //inputs
    inputGrupo:Grupo;
    inputDepartamentoNombre:string;
    inputDepartamentoDescripcion:string;
    inputUsuarioRol:Rol;
    inputUsuarioNombre:string;

    usuariosdepartamento:Array<any>;
    responseRoles: any[] = [];
    constructor(private apiService:ServicesApiService){
      this.llenarRoles();
      this.opcionesRol = [{id:0, rol:"Seleccione el Rol"}].concat(this.obtenerRolesDelBack());
      
      this.opcionesGrupoDepartamento = [{id:0, name:"Seleccione el Grupo"}].concat(this.obtenerGruposDelBack());

      this.inputGrupo = this.opcionesGrupoDepartamento[0];
      this.inputUsuarioRol = this.opcionesRol[0];
      this.inputDepartamentoDescripcion = "";
      this.inputDepartamentoNombre = "";
      this.inputUsuarioNombre = "";
      this.usuariosdepartamento = [];
    }
  
    ngOnInit(): void {
      this.llenarRoles();
      this.opcionesRol = this.opcionesRol.concat(this.responseRoles);
      console.log(this.opcionesRol);
    }
    llenarRoles(){
      /*
      this.apiService.obtenerRolesDelBack().subscribe(
        data => {
          this.responseRoles = data;
          console.log(this.responseRoles);
        }
      );*/
      this.apiService.obtenerRolesDelBack().pipe(
        catchError(error => {
          // Manejar errores generales aquí
          //return of(error); // Opcional: puedes retornar un valor predeterminado u otra acción en lugar del error
          console.log(error);
          return of(error);
          this.responseRoles = [];
        })
      ).subscribe(data => {
        // Manejar los datos de la respuesta aquí
        this.responseRoles = data;
        console.log(this.responseRoles);
      });
    }
    listarUsuarios(){
      return this.usuariosdepartamento;
    }

    resetearInputUsuario(){
      this.inputUsuarioNombre = "";
      this.inputUsuarioRol = this.opcionesRol[0];
    }
    agregarUsuario(){
      this.usuariosdepartamento.push({name:this.inputUsuarioNombre, rol:this.inputUsuarioRol});
      this.resetearInputUsuario();
    }
    eliminarUsuarioCargado(id:string){
      this.usuariosdepartamento = this.usuariosdepartamento.filter(usuario => usuario.name !== id);
      console.log("Se elimino el usuario: ", id);
    }
    obtenerGruposDelBack(){
      return  [{id:1, name:"Departamento Tecnico"},{id:2, name:"Departamento Diseño"},{id:3, name:"Departamento Logica"}];
    }
    obtenerRolesDelBack(){
      return  [
        {"id": 1, "rol": "Presidente"},
        {"id": 2, "rol": "Vicepresidente"},
        {"id": 3, "rol": "Tesorero"},
        {"id": 4, "rol": "Secretario"},
        //Agrega más roles según sea necesario
    ];
    }
}
