import {Component, OnInit} from "@angular/core";
import {SocioService} from "../SocioService/socioService.service";

@Component({
  selector: "app-ver-socio",
  templateUrl: "./ver-socio.component.html",
  styleUrls: ["./ver-socio.component.css"],
})
export class VerSocioComponent implements OnInit{
  formData: any;

  constructor(private socioService: SocioService) {} /** Angular usa Inyección de Dependencias como Spring boot entonces
   vos no instanciás esto, te lo instancia automáticamente*/

  ngOnInit() {
    this.socioService.notificarVistaSocio.subscribe((data: any) => { /** Recibo el formulario para poder mostrarlo.
    El eventEmitter es como una especie de "parámetro" que se le pasa al subscribe (en este caso, en el servicio,
 porque el servicio es el que permite la comunicación entre componentes, emite el formulario (o sea se lo pasa por "parámetro" ponele)
 ), y el subscribe es como un método que se ejecuta cuando se recibe el eventEmitter y lo asigna a la variable formData*/
      this.formData = data;
      console.log(data)
      console.log(data.usuario.nombre)
    })

  }

}
