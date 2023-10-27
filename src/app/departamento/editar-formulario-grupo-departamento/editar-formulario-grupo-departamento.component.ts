  import { Component } from '@angular/core';
  import { grupo, atributosGrupo, atributosUsuario } from './usuarios'; 
  import { Rol, roles } from '../../departamento/formulario-grupo-departamento/roles';

  @Component({
    selector: 'app-editar-formulario-grupo-departamento',
    templateUrl: './editar-formulario-grupo-departamento.component.html',
    styleUrls: ['./editar-formulario-grupo-departamento.component.css']
  })
  export class EditarFormularioGrupoDepartamentoComponent {
    roles: Rol[] = roles;
    inputGrupoNombre:string;
    inputGrupoDescripcion:string;
    listarGrupoUsuarios: Array<any>;
    inputUsuarioNombre:string;
    selectedRol: string;

    
    constructor(){
      this.inputGrupoNombre=grupo.name;
      this.inputGrupoDescripcion=grupo.description;
      this.listarGrupoUsuarios=grupo.usuarios;
      this.inputUsuarioNombre="";
      this.selectedRol=" ";
    }
    listarUsuarios(){
      return this.listarGrupoUsuarios;
    }
    resetearInputUsuario(){
      this.inputUsuarioNombre = " ";
      this.selectedRol = this.listarGrupoUsuarios[0].rol;
    }
    eliminarUsuarioCargado(id:string){
      this.listarGrupoUsuarios = this.listarGrupoUsuarios.filter( usuario => usuario.nombre !== id);
      console.log("Se elimino el usuario: ", id);
    }
    agregarUsuario(){
      this.listarGrupoUsuarios.push({name:this.listarGrupoUsuarios, roles:this.selectedRol});
      this.resetearInputUsuario();
    }
  }
  console.log("Id del grupo: ",grupo.id);
  console.log("Nombre del grupo: ",grupo.name);
  console.log("Descripcion del grupo: ",grupo.description);
  console.log("Usuarios: ",grupo.usuarios);