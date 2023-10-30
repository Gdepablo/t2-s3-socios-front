import { Component, OnInit, Input} from '@angular/core';
import { Data } from '../interfaces/data';
import { Router } from '@angular/router';

@Component({
  selector: 'app-card-departamento-interno',
  templateUrl: './card-departamento-interno.component.html',
  styleUrls: ['./card-departamento-interno.component.css']
})
export class CardDepartamentoInternoComponent {
  constructor(private router: Router) { }
  ngOnInit(): void {

  }
  
  @Input() data: Data = {id: 0,nombre:"",icono:"",description:""};

  editarDepartamento(id:number) {
    this.router.navigate(['departamentos/editar-departamento', id]);
  }
}
