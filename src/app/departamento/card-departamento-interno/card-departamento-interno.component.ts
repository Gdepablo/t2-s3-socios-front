import { Component, OnInit } from '@angular/core';
import { JsonDataService } from './servicio/json-data.service'; //Importamos el servicio
import { Component, Input } from '@angular/core';
import { Data } from '../interfaces/data';

@Component({
  selector: 'app-card-departamento-interno',
  templateUrl: './card-departamento-interno.component.html',
  styleUrls: ['./card-departamento-interno.component.css']
})
export class CardDepartamentoInternoComponent {
  constructor(private jsonDataService: JsonDataService) { }
  ngOnInit(): void {
    this.jsonDataService.getData().subscribe((data: any) => {
      // Muestra los datos aquí por la consola
      console.log(data);
    });
  }
  
  @Input() data: Data = {nombre:"",icono:"",description:""};
}
