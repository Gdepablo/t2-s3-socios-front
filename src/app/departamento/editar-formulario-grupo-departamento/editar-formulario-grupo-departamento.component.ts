  import { Component } from '@angular/core';
  import { atributosGrupo, atributosUsuario,grupo } from './usuarios'; 

  @Component({
    selector: 'app-editar-formulario-grupo-departamento',
    templateUrl: './editar-formulario-grupo-departamento.component.html',
    styleUrls: ['./editar-formulario-grupo-departamento.component.css']
  })
  export class EditarFormularioGrupoDepartamentoComponent {
    grupos: atributosGrupo[] = [grupo];
    inputGrupoNombre:string;
    inputGrupoDescripcion:string;
    
    constructor(){
      this.inputGrupoNombre=grupo.name;
      this.inputGrupoDescripcion=grupo.description;
    }
    
  }
  console.log("Nombre del grupo: ",grupo.name);
  console.log("Descripcion del grupo: ",grupo.description);