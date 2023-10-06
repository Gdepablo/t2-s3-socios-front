import { HttpClient } from '@angular/common/http';
import { SocioService } from '../SocioService/socioService.service';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { Component, OnInit} from "@angular/core";
import { Router } from '@angular/router';
import { environment } from 'src/environments/environment.development';

export enum TypeOfUsuario {
  ADMINISTRADOR = "ADMINISTRADOR",
  ADHERENTE = "ADHERENTE",
  PLENARIO = "PLENARIO",
}

export enum TypeOfSocio {
  GRANDE = "GRANDE",
  MEDIANA = "MEDIANA",
  PEQUENIA = "PEQUEÑA",
  MICROPYME = "MICROPYME",
}

export enum Area {
  NORMATIVA = "NORMATIVA",
  RRII = "RELACIONES INTERNACIONALES",
  AMBIENTE = "AMBIENTE",
  COMITE_EJECUTIVO = "COMITÉ EJECUTIVO",
  COMISION = "COMISIÓN",
  DIRECTIVA = "DIRECTIVA",
  EMPRESAS = "EMPRESAS",
  CAMARAS = "CÁMARAS",
  PRESIDENTES = "PRESIDENTES",
  GERENTES = "GERENTES",
  COMEX = "COMEX",
  PYME = "PYME",
  FISCALES = "FISCALES",
  LABORALES = "LABORALES",
  LEGALES = "LEGALES",
  ENVASES = "ENVASES",
}

@Component({
  selector: 'app-dialog-body',
  templateUrl: './dialog-body.component.html',
  styleUrls: ['./dialog-body.component.css'],
})
export class DialogBodyComponent implements OnInit {
  constructor(private http: HttpClient, private socioService: SocioService, private router: Router) {
  }
  editMode:boolean = false
  allSocios: any[] = []
  provinciasArray: any[] = []
  disableSaveButton: boolean = false

  ngOnInit() { 
    this.formData.patchValue({
      tipoDeUsuario: null,
      tipoDeSocio: null,
      area: null,
      provincia: null,
    })

    this.socioService.prueba.emit(this.formData)
  }

  formData: any = new FormGroup({
    id: new FormControl(null,null),
    idProvincia: new FormControl(null,null),
    username: new FormControl(null,[Validators.required, Validators.minLength(1), Validators.maxLength(30)]),
    password: new FormControl(null,[Validators.required, Validators.minLength(8), Validators.maxLength(30)]),
    tipoDeUsuario: new FormControl(TypeOfUsuario.ADMINISTRADOR,Validators.required),
    nombreEmpresa: new FormControl(null,[Validators.required, Validators.minLength(1), Validators.maxLength(10)]), //Siglas
    razonSocial: new FormControl(null,[Validators.required, Validators.minLength(1), Validators.maxLength(70)]), //Nombre completo
    telefono: new FormControl(null,[Validators.required, Validators.minLength(1), Validators.maxLength(30)]),
    mail: new FormControl(null,[Validators.required, Validators.minLength(10), Validators.maxLength(90)]),
    cuit: new FormControl(null,[Validators.required, Validators.minLength(1), Validators.maxLength(12)]),
    tipoDeSocio: new FormControl(null,Validators.required),
    urlSocio: new FormControl(null,[Validators.required, Validators.minLength(1), Validators.maxLength(50)]),
    area: new FormControl(null,Validators.required),
    calle: new FormControl(null,[Validators.required, Validators.minLength(1), Validators.maxLength(100)]),
    altura: new FormControl(null,[Validators.required, Validators.minLength(1), Validators.maxLength(4)]),
    piso: new FormControl(null,[Validators.required, Validators.minLength(1), Validators.maxLength(4)]),
    codigoPostal: new FormControl(null,[Validators.required, Validators.minLength(1), Validators.maxLength(4)]),
    provincia: new FormControl(null,Validators.required),
    urlLogo: new FormControl(null,[Validators.required, Validators.minLength(1), Validators.maxLength(90)]),
  });// Este form es el que esta vinculado al HTML. 
  tipoDeUsuario: string[] =  Object
  .keys(TypeOfUsuario)
  .filter((valorDeEnum) => isNaN(Number(valorDeEnum))) //NaN: Not a Number

  tipoDeSocio = Object.keys(TypeOfSocio).filter((valorDeEnum) =>
    isNaN(Number(valorDeEnum))
  );

  Area = Object.keys(Area).filter((valorDeEnum) => isNaN(Number(valorDeEnum)));

    Provincia = this.socioService.getProvincias().subscribe((provinciasJSON: any) => { //Consume el endpoint del back de provincias y lo agrega al array.
      provinciasJSON.provincias.forEach((provincia: any) => {
        this.socioService.provincias.push({nombre: provincia.nombre, id: provincia.id});
      })
      this.provinciasArray = this.socioService.provincias;
    })
  

  saveData(): void {

    if(this.formData.get('id').value != null ){
      if(this.editMode == true) {
      this.socioService.updateUser(this.formData.get('id').value, this.formData).subscribe();}
      else {
        this.editMode = true
      }
   //Llama al servicio para que persista el usuario
    }
   else {
    this.socioService.saveUser(this.formData).subscribe();}
    this.router.navigate(['']);
  }
}
