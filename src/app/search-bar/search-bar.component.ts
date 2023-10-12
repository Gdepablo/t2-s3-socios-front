import { SocioService } from './../SocioService/socioService.service';
import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';

@Component({
  selector: 'app-search-bar',
  templateUrl: './search-bar.component.html',
  styleUrls: ['./search-bar.component.css']
})
export class SearchBarComponent{
  @ViewChild('searchInput') searchInput!: ElementRef;
  searchTextChanged!: string
  constructor(private socioService: SocioService) {}

  
  




    buscarSocioSegun() { //Busca por socio o categoria//Ver el tema del string de area para pasarselo al back y eso, si recibe 2 parametros o que
    this.socioService.searchTextChanged.emit(this.searchInput.nativeElement?.value) //Emito el string para que lo reciba el administracion component
   }

}
