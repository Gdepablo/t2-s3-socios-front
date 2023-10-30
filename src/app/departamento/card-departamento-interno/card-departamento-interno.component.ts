import { Component, OnInit, Input} from '@angular/core';
import { Data } from '../interfaces/data';

@Component({
  selector: 'app-card-departamento-interno',
  templateUrl: './card-departamento-interno.component.html',
  styleUrls: ['./card-departamento-interno.component.css']
})
export class CardDepartamentoInternoComponent {
  constructor() { }
  ngOnInit(): void {

  }
  
  @Input() data: Data = {nombre:"",icono:"",description:""};
}
