import { Component, OnInit, Input} from '@angular/core';
import { Data } from '../interfaces/data';
import { Router } from '@angular/router';

@Component({
  selector: 'app-card-departamento-interno',
  templateUrl: './card-departamento-interno.component.html',
  styleUrls: ['./card-departamento-interno.component.css']
})
export class CardDepartamentoInternoComponent implements OnInit{

  constructor(private router: Router) { 
  }
  ngOnInit(): void {

  }
  
  @Input() data: any= {id: 0,nombreDeDepartamento:"",icono:"",descripcion:""};
  @Input() idPadre: any = 0;
  editarDepartamento(id:number) {
    this.router.navigate(['departamentos/editar-departamento', id]);
  }
  redirrecionar(url:string){
    window.location.href = url;
  }
}
