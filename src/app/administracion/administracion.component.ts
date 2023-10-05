import { HttpClient } from '@angular/common/http';
import { Area, DialogBodyComponent, Provincia, TypeOfSocio, TypeOfUsuario } from './../dialog-body/dialog-body.component';
import { SocioService } from './../SocioService/socioService.service';
import { Component,Inject,OnDestroy,OnInit} from '@angular/core';
import {MAT_DIALOG_DATA, MatDialog} from '@angular/material/dialog';
import { environment } from 'src/environments/environment.development';
import { Router } from '@angular/router';


@Component({
  selector: 'app-administracion',
  templateUrl: './administracion.component.html',
})
export class AdministracionComponent implements OnInit {
  socios: any[] = []
  editdata: any
  formData: any
  editMode: boolean 
  constructor(private matDialog: MatDialog, private socioService: SocioService, private http: HttpClient, @Inject(MAT_DIALOG_DATA) public dialog_data: any, private router: Router){
    this.editMode = false
  }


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
     /*this.matDialog.open(DialogBodyComponent, { //Aca te abre el html de dialog-body
    })*/
    
    this.router.navigate(["/gestion-de-socios/agregar-socio"])
  
  }

    updateUser(id: String): void {
      this.socioService.getUserById(id).subscribe((item: any) => {
        this.editdata = item;
       this.socioService.patchearFormulario(this.formData, this.editdata)})
      this.matDialog.open(DialogBodyComponent, this.dialog_data) //Abro el dialog con el template del DialogBodyComponent y los datos del dialogConfig
 }
  

    borrarSocio(id: String):void {
      this.socioService.deleteSocio(id).subscribe();
    }

    verSocio(id:String) {
      this.socioService.getUserById(id).subscribe((item: any) => {
        this.editdata = item; //Guardo el item que me devuelve el servicio en editdata
        this.socioService.soloEdicion.emit(true)
        this.editMode = true
        this.socioService.patchearFormulario(this.formData, this.editdata)

      })
      this.matDialog.open(DialogBodyComponent, {
        data: {
          editdata: this.editdata,
          disableSaveButton: true
        }})
    }

    public insertarUsuarioDePrueba(): void {
      const telefonos = "4542352"; // Obtener la cadena de entrada
      const telefonoArray = telefonos.split(','); // Dividir la cadena en un arreglo
      this.http.post<any>(`${environment.apiUrl}/area`,{ //TODO FIX
          "nombreArea": "COMITE_EJECUTIVO"

      }).subscribe();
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
        cuit: 253540,
        tipoDeSocio: {
          nombreTipoSocio: TypeOfSocio.GRANDE},
        urlEmpresa: "https://www.google.com/",
        area: {nombreArea: Area.COMITE_EJECUTIVO},
        logoUrl: "imgref",
      }).subscribe();

      //console.log(this.formData.get('nombreTipoSocio').value)
    }

  showModal(): void {
    document.getElementById('nuevo-socio-modal')?.classList.remove('hidden');
  }
}
