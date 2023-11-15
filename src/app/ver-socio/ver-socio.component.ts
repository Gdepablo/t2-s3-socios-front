import {Component, OnInit} from "@angular/core";
import {SocioService} from "../SocioService/socioService.service";

@Component({
  selector: "app-ver-socio",
  templateUrl: "./ver-socio.component.html",
  styleUrls: ["./ver-socio.component.css"],
})
export class VerSocioComponent implements OnInit{
  formData: any;

  constructor(private socioService: SocioService) {
    this.formData =  null;
  }

  ngOnInit() {
    console.log("Datos:",this.formData);
    //No llama a este emisor ver que esta fallando...
    this.socioService.notificarVistaSocio.subscribe((data: any) => {
      this.formData = data;
      console.log(data.usuario.nombre)
    })

  }

}
