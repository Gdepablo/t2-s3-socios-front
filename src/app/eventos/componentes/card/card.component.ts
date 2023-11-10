import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-card',
  templateUrl: './card.component.html',
  styleUrls: ['./card.component.css']
})
export class CardComponent {
  @Input() infoEvento: any;

  redireccionar(url:string):void{
    //window.location.href = url;
    console.log(url);
    
  }

  constructor() {
  }
  ver(){
    if(this.infoEvento){
      window.location.href = '/eventos/ver-evento/' + this.infoEvento.id;
    }
  }
  editar(){
    window.location.href = '/eventos/editar-evento/' + this.infoEvento.id
  }
}
