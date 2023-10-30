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
    listarGrupoUsuarios: Array<any>;
    inputUsuarioNombre:string;
    selectedRol: string;
    atributosUsuarios: atributosUsuario[]=grupo.usuarios;
    
    
    constructor(){
      this.inputGrupoNombre=grupo.name;
      this.inputGrupoDescripcion=grupo.description;
      this.listarGrupoUsuarios=grupo.usuarios;
      this.inputUsuarioNombre="";
      this.selectedRol=this.roles[0].rol;
      this.atributosUsuarios=[];
    }
    agregarUsuario(){
        const nuevoUsuario  = {
        id: this.listarGrupoUsuarios.length+1,
        rol: this.selectedRol,
        nombre: this.inputUsuarioNombre
      };
      this.listarGrupoUsuarios.push(nuevoUsuario);
      this.resetearInputUsuario();
      console.log(this.listarGrupoUsuarios);
    }
    
    resetearInputUsuario(){
      this.inputUsuarioNombre = " ";
      this.selectedRol = this.roles[0].rol;
    }
    eliminarUsuarioCargado(id:string){
      this.listarGrupoUsuarios = this.listarGrupoUsuarios.filter( usuario => usuario.nombre !== id);
      console.log("Se elimino el usuario: ", id);
    }
    
    editarUsuario(usuario: any) {
      usuario.editando = !usuario.editando;
      if (!usuario.editando) {
        // Aquí debes realizar la actualización de los datos del usuario
        // Puedes llamar a un servicio o realizar una petición HTTP para guardar los cambios en el servidor.
      }
    }
    listarUsuarios(){
      return this.listarGrupoUsuarios;
    }
    
  }
  console.log("Id del grupo: ",grupo.id);
  console.log("Nombre del grupo: ",grupo.name);
  console.log("Descripcion del grupo: ",grupo.description);
  console.log("Usuarios: ",grupo.usuarios);
  