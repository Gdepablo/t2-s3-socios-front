import { HttpClient } from '@angular/common/http';
import { Area, DialogBodyComponent, Provincia, TypeOfSocio, TypeOfUsuario } from './../dialog-body/dialog-body.component';
import { SocioService } from './../SocioService/socioService.service';
import { Component,Inject,OnInit} from '@angular/core';
import {MAT_DIALOG_DATA, MatDialog} from '@angular/material/dialog';
import { environment } from 'src/environments/environment.development';


@Component({
  selector: 'app-administracion',
  templateUrl: './administracion.component.html',
})
export class AdministracionComponent implements OnInit {
  socios: any[] = []
  editdata: any
  formData: any
  constructor(private matDialog: MatDialog, private socioService: SocioService, private http: HttpClient, @Inject(MAT_DIALOG_DATA) public dialog_data: any){}

  ngOnInit() {
    
    this.socioService.findAll().subscribe((socios: any) => {
      this.socios = socios.content;
    })

    this.socioService.prueba.subscribe((data: any) => {
      this.formData = data
    })
    
  }

  openDialog() : void {
     // Abre el diálogo y guarda una referencia a MatDialogRef
     // Puedes guardar la referencia en una propiedad de clase si necesitas acceder a ella más tarde
     this.matDialog.open(DialogBodyComponent, { //Aca te abre el html de dialog-body
    })}

    updateUser(id: String): void {
        this.socioService.getUserById(id).subscribe((item: any) => {
          this.editdata = item;
          this.formData.patchValue({
            id: this.editdata.id,
            nombreEmpresa: this.editdata.nombreDeEmpresa,
            razonSocial: this.editdata.razonSocial,
            CUIT: this.editdata.CUIT,
            area: this.editdata.area,
            tipoDeSocio: this.editdata.tipoDeSocio,
            tipoDeUsuario: this.editdata.usuario.tipoDeUsuario,
            username: this.editdata.usuario.nombre, //La contraseña no se muestra
            calle: this.editdata.ubicacion.calle,
            altura: this.editdata.ubicacion.altura,
            piso: this.editdata.ubicacion.piso,
            codigoPostal: this.editdata.ubicacion.codigoPostal,
            provincia: this.editdata.ubicacion.provincia,
            mail: this.editdata.contacto.mail,
            telefono: this.editdata.contacto.numeroTelefono,
            urlEmpresa: this.editdata.urlEmpresa,
            logoUrl:this.editdata.logoUrl})})
        const dialogRef = this.matDialog.open(DialogBodyComponent, this.dialog_data) //Abro el dialog con el template del DialogBodyComponent y los datos del dialogConfig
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

  showModal(): void {
    document.getElementById('nuevo-socio-modal')?.classList.remove('hidden');
  }
}
