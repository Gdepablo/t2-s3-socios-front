import { Component } from '@angular/core';
interface Rol{
  id:number;
  rol:string;
}
interface Grupo{
  id:number;
  name:string;
}
@Component({
  selector: 'app-formulario-departamento',
  templateUrl: './formulario-departamento.component.html',
  styleUrls: ['./formulario-departamento.component.css']
})
export class FormularioDepartamentoComponent {
    opcionesRol:Array<Rol>;
    opcionesGrupoDepartamento:Array<Grupo>;
    //inputs
    inputGrupo:Grupo;
    inputDepartamentoNombre:string;
    inputDepartamentoDescripcion:string;
    inputUsuarioRol:Rol;
    inputUsuarioNombre:string;

    usuariosdepartamento:Array<any>;

    constructor(){
      this.opcionesRol = [{id:0, rol:"Seleccione el Rol"}].concat(this.obtenerRolesDelBack());
      
      this.opcionesGrupoDepartamento = [{id:0, name:"Seleccione el Grupo"}].concat(this.obtenerGruposDelBack());

      this.inputGrupo = this.opcionesGrupoDepartamento[0];
      this.inputUsuarioRol = this.opcionesRol[0];
      this.inputDepartamentoDescripcion = "";
      this.inputDepartamentoNombre = "";
      this.inputUsuarioNombre = "";
      this.usuariosdepartamento = [];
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
      return  [{id:1, rol:"Presidente"},{id:2, rol:"VicePresidente"},{id:3, rol:"Tesorero"}];
    }
}
