import { SocioService } from '../SocioService/socioService.service';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import {MAT_DIALOG_DATA, MatDialog, MatDialogConfig, MatDialogRef } from '@angular/material/dialog';
import { Component, Inject, OnDestroy, OnInit} from "@angular/core";

export enum TypeOfUsuario {
  ADMINISTRADOR,
  ADHERENTE,
  PLENARIO,
}

export enum TypeOfSocio {
  GRANDE,
  MEDIANA,
  PEQUENIA,
  MICROPYME,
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
  ENVASES,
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
  TUCUMÁN,
}

@Component({
  selector: 'app-dialog-body',
  templateUrl: './dialog-body.component.html',
  styleUrls: ['./dialog-body.component.css'],
})
export class DialogBodyComponent implements OnInit {
  constructor(private dialogRef: MatDialogRef<DialogBodyComponent>, private socioService: SocioService, @Inject(MAT_DIALOG_DATA) public data: any) {
    this.disableSaveButton = data.disableSaveButton;
  }
  editMode:boolean = false
  allSocios: any[] = []
  disableSaveButton: boolean = false

  ngOnInit() {
    
    this.formData.patchValue({
      tipoDeUsuario: null,
      tipoDeSocio: null,
      area: null,
      provincia: null,
    })

    this.socioService.prueba.emit(this.formData)
    this.socioService.soloEdicion.subscribe( (valor: boolean) => 
      this.editMode = valor
    )
  }

  formData: any = new FormGroup({
    id: new FormControl(null,null),
    username: new FormControl(null,[Validators.required, Validators.minLength(1), Validators.maxLength(30)]),
    password: new FormControl(null,[Validators.required, Validators.minLength(8), Validators.maxLength(30)]),
    tipoDeUsuario: new FormControl(TypeOfUsuario.ADMINISTRADOR,Validators.required),
    nombreEmpresa: new FormControl(null,[Validators.required, Validators.minLength(1), Validators.maxLength(10)]), //Siglas
    razonSocial: new FormControl(null,[Validators.required, Validators.minLength(1), Validators.maxLength(70)]), //Nombre completo
    telefono: new FormControl(null,[Validators.required, Validators.minLength(1), Validators.maxLength(30)]),
    mail: new FormControl(null,[Validators.required, Validators.minLength(10), Validators.maxLength(90)]),
    cuit: new FormControl(null,[Validators.required, Validators.minLength(1), Validators.maxLength(12)]),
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

  tipoDeSocio = Object.keys(TypeOfSocio).filter((valorDeEnum) =>
    isNaN(Number(valorDeEnum))
  );

  Area = Object.keys(Area).filter((valorDeEnum) => isNaN(Number(valorDeEnum)));

  Provincia = Object.keys(Provincia).filter((valorDeEnum) =>
    isNaN(Number(valorDeEnum))
  );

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
    // Cierra el diálogo (modal)
    this.dialogRef.close();
  }
}
