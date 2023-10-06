import { HttpClient } from '@angular/common/http';
import { Area, TypeOfSocio, TypeOfUsuario } from './../dialog-body/dialog-body.component';
import { SocioService } from './../SocioService/socioService.service';
import { Component,OnInit} from '@angular/core';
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
  constructor(private socioService: SocioService, private http: HttpClient,  private router: Router){
    this.editMode = false
    disableSaveButton: true //Pasarselo al ts del dialog-body
  }


  ngOnInit() {
    
    this.socioService.findAll().subscribe((socios: any) => {
      this.socios = socios.content;
    })

    this.socioService.prueba.subscribe((data: any) => {
      this.formData = data
    })

  }

  agregarSocio() : void {  
    this.router.navigate(["/gestion-de-socios/agregar-socio"])
  }

    updateUser(id: String): void {
      this.socioService.getUserById(id).subscribe((item: any) => {
        this.editdata = item;
       this.socioService.patchearFormulario(this.formData, this.editdata)})
      //this.matDialog.open(DialogBodyComponent, this.dialog_data) //Abro el dialog con el template del DialogBodyComponent y los datos del dialogConfig
 }
  

    borrarSocio(id: String):void {
      this.socioService.deleteSocio(id).subscribe();
    }

    verSocio(id:String) {
      this.socioService.getUserById(id).subscribe((item: any) => {
        this.editdata = item; //Guardo el item que me devuelve el servicio en editdata

        this.socioService.patchearFormulario(this.formData, this.editdata)

      })
      /*this.matDialog.open(DialogBodyComponent, {
        data: {
          editdata: this.editdata,
          disableSaveButton: true
        }})*/
    }

    public insertarUsuarioDePrueba(): void {
      const telefonos = "4542352"; // Obtener la cadena de entrada
      const telefonoArray = telefonos.split(','); // Dividir la cadena en un arreglo
      this.http.post<any>(`${environment.apiUrl}/area`,{
        "nombreArea": Area.RRII
    }).subscribe();
      this.http.post<any>(`${environment.apiUrl}/tipoDeSocio`,{ 
          "nombreTipoSocio": TypeOfSocio.GRANDE
      }).subscribe();
      this.http.post<any>(`${environment.apiUrl}/socios`,{
        usuario: {
          tipoDeUsuario: TypeOfUsuario.PLENARIO,
          nombre: "Sarasa",
          contrasenia: "123456789",
        },
        ubicacion: {
          calle: 25,
          altura: 32,
          piso: 10,
          codigoPostal: 3030,
          nombreProvincia: "BUENOS AIRES",
          idProvincia: 6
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
        urlSocio: "https://www.google.com/",
        area: {nombreArea: Area.RRII},
        urlLogo: "imgref",
      }).subscribe();

      //console.log(this.formData.get('nombreTipoSocio').value)
    }

  showModal(): void {
    document.getElementById('nuevo-socio-modal')?.classList.remove('hidden');
  }
}
