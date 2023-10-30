import { Component } from '@angular/core';
import { Rol, roles } from './roles';

// Accede a los datos del arreglo roles
console.log("Arreglo",roles);

// Agrega un nuevo rol al arreglo
/*const nuevoRol: Rol = {
  id: 2,
  rol: 'Invitado'
};
roles.push(nuevoRol);
console.log("Arreglo",roles);
*/
@Component({
  selector: 'app-formulario-grupo-departamento',
  templateUrl: './formulario-grupo-departamento.component.html',
  styleUrls: ['./formulario-grupo-departamento.component.css']
})
export class FormularioGrupoDepartamentoComponent {

  roles: Rol[] = roles;
  selectedRol: string;
  inputUsuarioNombre:string;
  usuariosDepartamento:Array<any>;
  inputGrupoNombre:string;
  inputGrupoDescripcion:string;

  constructor() {
    this.inputUsuarioNombre = " ";
    this.usuariosDepartamento = [];
    this.selectedRol=this.roles[0].rol;
    this.inputGrupoDescripcion=" ";
    this.inputGrupoNombre=" ";
  }
  listarUsuarios(){
    return this.usuariosDepartamento;
  }
  resetearInputUsuario(){
    this.inputUsuarioNombre = "";
    this.selectedRol = this.roles[0].rol;
  }
  agregarUsuario(){
    this.usuariosDepartamento.push({name:this.inputUsuarioNombre, roles:this.selectedRol});
    this.resetearInputUsuario();
  }
  eliminarUsuarioCargado(id:string){
    this.usuariosDepartamento = this.usuariosDepartamento.filter(usuario => usuario.name !== id);
    console.log("Se elimino el usuario: ", id);
  }
  
}

