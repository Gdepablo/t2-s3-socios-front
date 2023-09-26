import { GenerateUserService } from './../addMember/generateUser.service';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { Component, OnInit } from "@angular/core";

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


//TODO: ADD FORM VALIDATION.

@Component({
  selector: 'app-dialog-body',
  templateUrl: './dialog-body.component.html',
  styleUrls: ['./dialog-body.component.css']
})
export class DialogBodyComponent implements OnInit {
  ngOnInit() {
    this.formData = {
      tipoDeUsuario: null,
      tipoDeSocio: null,
      area: null,
      provincia: null,
    };
  }

  formData: any = new FormGroup({
    username: new FormControl(null,[Validators.required, Validators.minLength(1), Validators.maxLength(30)]),
    password: new FormControl(null,[Validators.required, Validators.minLength(8), Validators.maxLength(30)]),
    tipoDeUsuario: new FormControl('',Validators.required),
    acronimo: new FormControl(null,[Validators.required, Validators.minLength(1), Validators.maxLength(10)]),
    razonSocial: new FormControl(null,[Validators.required, Validators.minLength(1), Validators.maxLength(70)]),
    CUIT: new FormControl(null,[Validators.required, Validators.minLength(1), Validators.maxLength(12)]),
    tipoDeSocio: new FormControl('',Validators.required),
    urlEmpresa: new FormControl(null,[Validators.required, Validators.minLength(1), Validators.maxLength(30)]),
    area: new FormControl('',Validators.required),
    domicilio: new FormControl(null,[Validators.required, Validators.minLength(1), Validators.maxLength(100)]),
    altura: new FormControl(null,[Validators.required, Validators.minLength(1), Validators.maxLength(4)]),
    piso: new FormControl(null,[Validators.required, Validators.minLength(1), Validators.maxLength(4)]),
    provincia: new FormControl('',Validators.required),
    logoUrl: new FormControl(null,[Validators.required, Validators.minLength(1), Validators.maxLength(90)]),
  });// Objeto para almacenar los datos del formulario
  tipoDeUsuario = Object
    .keys(TypeOfUsuario)
    .filter((valorDeEnum) => isNaN(Number(valorDeEnum))) // NAN: Not A Number

  tipoDeSocio = Object
    .keys(TypeOfSocio)
    .filter((valorDeEnum) => isNaN(Number(valorDeEnum)))

  Area = Object
    .keys(Area)
    .filter((valorDeEnum) => isNaN(Number(valorDeEnum)))

  Provincia = Object
    .keys(Provincia)
    .filter((valorDeEnum) => isNaN(Number(valorDeEnum)))

  constructor(private dialogRef: MatDialogRef<DialogBodyComponent>, private userService: GenerateUserService) {}

  saveData(): void {
    // Aquí puedes hacer lo que necesites con los datos del formulario
    // Por ejemplo, puedes convertirlos a JSON y cerrar el diálogo
    const jsonData = JSON.stringify(this.formData);
    this.userService.saveUser(this.formData).subscribe();

    // Cierra el diálogo
    this.dialogRef.close();
  }

}
