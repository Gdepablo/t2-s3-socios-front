import { HttpClient } from '@angular/common/http';
import { timer } from 'rxjs';
import { Area, DialogBodyComponent, Provincia, TypeOfSocio, TypeOfUsuario } from './../dialog-body/dialog-body.component';
import { SocioService } from './../SocioService/socioService.service';
import { AfterViewInit, Component,OnInit,ViewChild} from '@angular/core';
import {MatDialog, MatDialogConfig} from '@angular/material/dialog';
import { environment } from 'src/environments/environment.development';


@Component({
  selector: 'app-administracion',
  templateUrl: './administracion.component.html'
})
export class AdministracionComponent implements OnInit {
  socios: any[] = []
  constructor(private matDialog: MatDialog, private socioService: SocioService, private http: HttpClient)
  { 
   }
 
 

  ngOnInit() {
    this.socioService.findAll().subscribe((socios: any) => {
      this.socios = socios.content;
    })
  }

  openDialog() : void {
     // Abre el diálogo y guarda una referencia a MatDialogRef
     // Puedes guardar la referencia en una propiedad de clase si necesitas acceder a ella más tarde
     // this.dialogRef = dialogRef;
    const dialogRef = this.matDialog.open(DialogBodyComponent, { //Aca te abre el html de dialog-body
    })
    dialogRef.afterClosed().subscribe(() => {
      console.log('El diálogo se ha cerrado');
      // Puedes manejar el resultado aquí si es necesario
    });}

    editarSocio(id: string): void {
      const dialogRef = this.matDialog.open(DialogBodyComponent, { //Aca te abre el html de dialog-body

        //LOGICA DEL EDITAR SOCIO SEGUN ESTE ARTICULO  https://blog.angular-university.io/angular-material-dialog/
      })
      //this.socioService.updateUser(id).subscribe(

       //Rellenar con el form data despues
      //this.dialogBodyComponent.get(0).editarSocio(id);
    }

    borrarSocio(id: String):void {
      this.socioService.deleteSocio(id).subscribe();
    }

    public insertarUsuarioDePrueba(): void {
      const telefonos = "4542352"; // Obtener la cadena de entrada
      const telefonoArray = telefonos.split(','); // Dividir la cadena en un arreglo
      this.http.post<any>(`${environment.apiUrl}/socios`,{
        usuario: {
          tipoDeUsuario: TypeOfUsuario.PLENARIO,
          nombre: "pepitoElCarnicero",
          contrasenia: "123456789",
        },
        ubicacion: {
          calle: 25,
          altura: 32,
          piso: 10,
          codigoPostal: 3030,
          provincia: Provincia.CABA,
        },
        contacto: {
          numeroTelefono: ["1513213", "565465123"],
          mail: "uanchope@gmail.com",
        },
        nombreDeEmpresa: "Quackity", //Siglas
        razonSocial: "Un nombre random", //Nombre completo
        mail: "uanchope@gmail.com",
        cuit: 253540,
        tipoDeSocio: TypeOfSocio.GRANDE,
        urlEmpresa: "https://www.google.com/",
        area: Area.COMITE_EJECUTIVO,
        logoUrl: "imgref",
      }).subscribe();
    }

}
