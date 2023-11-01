  import { Component } from '@angular/core';
  import { grupo, atributosGrupo, atributosUsuario } from './usuarios'; 
  import { Rol, roles } from '../../departamento/formulario-grupo-departamento/roles';
  import { NgModule } from '@angular/core';
  import { FormsModule } from '@angular/forms';

  @Component({
    selector: 'app-editar-formulario-grupo-departamento',
    templateUrl: './editar-formulario-grupo-departamento.component.html',
    styleUrls: ['./editar-formulario-grupo-departamento.component.css']
  })
  export class EditarFormularioGrupoDepartamentoComponent {
    roles: Rol[] = roles;
    inputGrupoNombre:string;
    inputGrupoDescripcion:string;
    listarGrupoUsuarios: atributosUsuario[] = [];
    inputUsuarioNombre:string;
    selectedRol: string;
    
    constructor(){
      this.inputGrupoNombre=grupo.name;
      this.inputGrupoDescripcion=grupo.description;
      this.listarGrupoUsuarios=grupo.usuarios;
      this.inputUsuarioNombre="";
      this.selectedRol=this.roles[0].rol;
      console.log("Id del grupo: ",grupo.id);
      console.log("Nombre del grupo: ",grupo.name);
      console.log("Descripcion del grupo: ",grupo.description);
      console.log("Usuarios: ",grupo.usuarios);
    }
    agregarUsuario(){
      const nuevoUsuario  = {
        id: this.listarGrupoUsuarios.length+1,
        rol: this.selectedRol,
        nombre: this.inputUsuarioNombre,
        editando: false
      };
      this.listarGrupoUsuarios.push(nuevoUsuario);
      this.resetearInputUsuario();
      console.log("Id del grupo: ");
      console.log("Nombre del grupo: ",this.inputGrupoNombre);
      console.log("Descripcion del grupo: ",this.inputGrupoDescripcion);
      console.log("Usuarios: ",this.listarGrupoUsuarios);
      
    }
    
    resetearInputUsuario(){
      this.inputUsuarioNombre = " ";
      this.selectedRol = this.roles[0].rol;
    }
    eliminarUsuarioCargado(id:string){
      this.listarGrupoUsuarios = this.listarGrupoUsuarios.filter( usuario => usuario.nombre !== id);
      console.log("Se elimino el usuario: ", id);
      console.log("Id del grupo: ");
      console.log("Nombre del grupo: ",this.inputGrupoNombre);
      console.log("Descripcion del grupo: ",this.inputGrupoDescripcion);
      console.log("Usuarios: ",this.listarGrupoUsuarios);
    }
    editarUsuario(usuario: atributosUsuario) {
      console.log("Id del grupo: ");
      console.log("Nombre del grupo: ",this.inputGrupoNombre);
      console.log("Descripcion del grupo: ",this.inputGrupoDescripcion);
      console.log("Usuarios: ",this.listarGrupoUsuarios);
      usuario.editando=!usuario.editando;
    }
    listarUsuarios(){
      return this.listarGrupoUsuarios;
    }
    
  }
 
  