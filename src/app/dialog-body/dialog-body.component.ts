import { SocioService } from '../SocioService/socioService.service';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import {MatDialogRef } from '@angular/material/dialog';
import { Component, OnInit} from "@angular/core";

export enum TypeOfUsuario {
  ADMINISTRADOR,
  ADHERENTE,
  PLENARIO
}

export enum TypeOfSocio {
  GRANDE,
  MEDIANA,
  PEQUENIA,
  MICROPYME
}

export enum Area {
  NORMATIVA,
  RRII, //RELACIONES INTERNACIONALES
  AMBIENTE,
  COMITE_EJECUTIVO,
  COMISION,
  DIRECTIVA,
  EMPRESAS,
  CAMARAS,
  PRESIDENTES,
  GERENTES,
  COMEX,
  PYME,
  FISCALES,
  LABORALES,
  LEGALES,
  ENVASES
}

export enum Provincia {
  BUENOS_AIRES,
  CABA,
  CATAMARCA,
  CHACO,
  CHUBUT,
  CORDOBA,
  CORRIENTES,
  ENTRE_RIOS,
  FORMOSA,
  JUJUY,
  LA_PAMPA,
  LA_RIOJA,
  MENDOZA,
  MISIONES,
  NEUQUEN,
  RIO_NEGRO,
  SALTA,
  SAN_JUAN,
  SAN_LUIS,
  SANTA_CRUZ,
  SANTA_FE,
  SANTIAGO_DEL_ESTERO,
  TIERRA_DEL_FUEGO,
  TUCUMÁN
}

@Component({
  selector: 'app-dialog-body',
  templateUrl: './dialog-body.component.html',
  styleUrls: ['./dialog-body.component.css']
})
export class DialogBodyComponent implements OnInit {
  constructor(private dialogRef: MatDialogRef<DialogBodyComponent>, private socioService: SocioService) {
 // Si se proporcionaron datos desde el componente padre, úsalos para inicializar el formulario
  }
  editMode:boolean = false
  allSocios: any[] = []

  ngOnInit() {
    this.formData.patchValue({
      tipoDeUsuario: null,
      tipoDeSocio: null,
      area: null,
      provincia: null,
    });
    this.socioService.notificarComponente.subscribe((id: String) => {
      this.editarSocio(id)
    });
  }

  formData: any = new FormGroup({
    username: new FormControl(null,[Validators.required, Validators.minLength(1), Validators.maxLength(30)]),
    password: new FormControl(null,[Validators.required, Validators.minLength(8), Validators.maxLength(30)]),
    tipoDeUsuario: new FormControl(TypeOfUsuario.ADMINISTRADOR,Validators.required),
    nombreEmpresa: new FormControl(null,[Validators.required, Validators.minLength(1), Validators.maxLength(10)]), //Siglas
    razonSocial: new FormControl(null,[Validators.required, Validators.minLength(1), Validators.maxLength(70)]), //Nombre completo
    telefono: new FormControl(null,[Validators.required, Validators.minLength(1), Validators.maxLength(30)]),
    mail: new FormControl(null,[Validators.required, Validators.minLength(10), Validators.maxLength(90)]),
    CUIT: new FormControl(null,[Validators.required, Validators.minLength(1), Validators.maxLength(12)]),
    tipoDeSocio: new FormControl(null,Validators.required),
    urlEmpresa: new FormControl(null,[Validators.required, Validators.minLength(1), Validators.maxLength(50)]),
    area: new FormControl(null,Validators.required),
    calle: new FormControl(null,[Validators.required, Validators.minLength(1), Validators.maxLength(100)]),
    altura: new FormControl(null,[Validators.required, Validators.minLength(1), Validators.maxLength(4)]),
    piso: new FormControl(null,[Validators.required, Validators.minLength(1), Validators.maxLength(4)]),
    codigoPostal: new FormControl(null,[Validators.required, Validators.minLength(1), Validators.maxLength(4)]),
    provincia: new FormControl(null,Validators.required),
    logoUrl: new FormControl(null,[Validators.required, Validators.minLength(1), Validators.maxLength(90)]),
  });// Este form es el que esta vinculado al HTML. 
  tipoDeUsuario: string[] =  Object
  .keys(TypeOfUsuario)
  .filter((valorDeEnum) => isNaN(Number(valorDeEnum))) //NaN: Not a Number

  tipoDeSocio = Object
    .keys(TypeOfSocio)
    .filter((valorDeEnum) => isNaN(Number(valorDeEnum)))

  Area = Object
    .keys(Area)
    .filter((valorDeEnum) => isNaN(Number(valorDeEnum)))

  Provincia = Object
    .keys(Provincia)
    .filter((valorDeEnum) => isNaN(Number(valorDeEnum)))

  saveData(): void {
   //Llama al servicio para que persista el usuario
    this.socioService.saveUser(this.formData).subscribe();
    // Cierra el diálogo (modal)
    this.dialogRef.close();
  }

  
  deleteSocio(id:String):void { //Borrar socio
    this.socioService.deleteSocio(id).subscribe();
  }

  editarSocio(id: String):void {
    this.socioService.findAll().subscribe((socios: any) => {
      this.allSocios = socios;
    }) //Asigno los socios a la lista de socios
      let socio = this.allSocios.find((socio) => {return socio.id === id}) //Busco el socio por ID

    this.formData.setValue({
      nombreDeEmpresa: socio.nombreDeEmpresa,
      razonSocial: socio.razonSocial,
      CUIT: socio.CUIT,
      area: socio.area,
      tipoDeSocio: socio.tipoDeSocio,
      tipoDeUsuario: socio.usuario.tipoDeUsuario,
      nombre: socio.usuario.nombre,
      contrasenia: socio.usuario.contrasenia,
      calle: socio.ubicacion.calle,
      altura: socio.ubicacion.altura,
      piso: socio.ubicacion.piso,
      codigoPostal: socio.ubicacion.codigoPostal,
      provincia: socio.ubicacion.provincia,
      mail: socio.contacto.mail,
      telefono: socio.contacto.numeroTelefono,
      urlEmpresa: socio.urlEmpresa,
      logoUrl: socio.logoUrl,
    });

    this.editMode = true
}}
