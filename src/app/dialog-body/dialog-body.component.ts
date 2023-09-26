import { GenerateUserService } from './../addMember/generateUser.service';
import { MatDialogRef } from '@angular/material/dialog';
import { Component, OnInit } from "@angular/core";

export enum TypeOfMember {
  Administrador,
  Adherente,
  Plenario
}

//TODO: ADD FORM VALIDATION.

@Component({
  selector: 'app-dialog-body',
  templateUrl: './dialog-body.component.html',
  styleUrls: ['./dialog-body.component.css']
})
export class DialogBodyComponent implements OnInit {
  ngOnInit() {
    this.formData.typeOfMember = null;
    this.formData = {
      typeOfMember: null
    };
    
  }

  formData: any = {
    username: String,
    password: String,
    typeOfMember: null

  };// Objeto para almacenar los datos del formulario
  stringKeys = Object
    .keys(TypeOfMember)
    .filter((valorDeEnum) => isNaN(Number(valorDeEnum))) // NAN: Not A Number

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
