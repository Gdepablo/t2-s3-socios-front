import { OnDestroy } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { SocioService } from './../SocioService/socioService.service';
import { Component,OnInit} from '@angular/core';
import { environment } from 'src/environments/environment.development';
import { Router } from '@angular/router';

import { MatDialog, MatDialogConfig, MatDialogContainer } from '@angular/material/dialog';
import { DialogConfirmDeleteComponent } from '../dialog-confirm-delete/dialog-confirm-delete.component';


@Component({
  selector: 'app-administracion',
  templateUrl: './administracion.component.html',
})
export class AdministracionComponent implements OnInit, OnDestroy {
  socios: any[] = []
  usuarioAEditar: any
  formData: any
  editMode: boolean 
  constructor(private socioService: SocioService, private http: HttpClient,  private router: Router, private matDialog: MatDialog){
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

  ngOnDestroy(): void {
    //this.socioService.prueba.unsubscribe(); No entiendo por qué rompe si me desuscribo.
    this.socios = []
}

  agregarSocio() : void {  
    this.router.navigate(["/gestion-de-socios/agregar-socio"])
  }
    
    updateUser(id: String): void {
      this.router.navigate(['/gestion-de-socios/editar-socio']); //FUNCIONA! Falta editar la funcion patchearFormulario
      this.socioService.getUserById(id).subscribe((usuario: any) => {
      this.usuarioAEditar = usuario;
       this.socioService.patchearFormulario(this.formData, this.usuarioAEditar)})
       
      //this.matDialog.open(DialogBodyComponent, this.dialog_data) //Abro el dialog con el template del DialogBodyComponent y los datos del dialogConfig
 }
  

    borrarSocio(id: String):void {
      //Hacer que salte un modal (matDialog) que diga "¿Estas seguro que queres borrar este socio?" y si apreta si, ahi recien se borra. (O hacerlo directamente, como quieran
      this.matDialog.open(DialogConfirmDeleteComponent, {data:id})
      // const dialogConfig = new MatDialogConfig();
      //this.socioService.deleteSocio(id).subscribe(); 

      // open dialog, return true/false
      // const confirmDelete = DialogConfirmDeleteComponent;

      // if (confirmDelete) {
      //   this.socioService.deleteSocio(id).subscribe();
      // }
    }

    verSocio(id:String) {
      this.router.navigate(['/gestion-de-socios/ver-socio']);
      this.socioService.getUserById(id).subscribe((item: any) => {
        this.usuarioAEditar = item; //Guardo el item que me devuelve el servicio en editdata
       this.socioService.patchearFormulario(this.formData, this.usuarioAEditar)

      })
      /*this.matDialog.open(DialogBodyComponent, {
        data: {
          editdata: this.editdata,
          disableSaveButton: true
        }})*/
    }

    insertarNecesario():void {
         this.http.post<any>(`${environment.apiUrl}/area`,{ //Tipo de usuario no encontrado??? Por que?
        "nombreArea": "RRII"
    }).subscribe();
      this.http.post<any>(`${environment.apiUrl}/tipoDeSocio`,{ 
          "nombreTipoSocio": "GRANDE"
      }).subscribe();
      this.http.post<any>(`${environment.apiUrl}/tipoDeUsuario`,{
        "nombreTipoDeUsuario": "ADMINISTRADOR"
    }).subscribe();
    }

    public insertarUsuarioDePrueba(): void {
      const telefonos = "4542352"; // Obtener la cadena de entrada
      const telefonoArray = telefonos.split(','); // Dividir la cadena en un arreglo
      this.insertarNecesario();
      this.http.post<any>(`${environment.apiUrl}/socios`,{
        usuario: {
          nombre: "Capusotto",
          contrasenia: "123456789",
          tipoDeUsuarioId: 1,
        },
        ubicacion: {
          calle: 25,
          altura: 32,
          piso: 10,
          codigoPostal: 3030,
          idProvincia: 6,
          nombreProvincia: "BUENOS AIRES"
        },
        contacto: {
          numeroTelefono: ["1513213", "565465123"],
          mail: "uanchope@gmail.com",
        },
        nombreDeEmpresa: "Quackity", //Siglas
        razonSocial: "Un nombre random", //Nombre completo
        cuit: 253540,
        tipoDeSocioId: 1,
        urlSocio: "https://www.google.com/",
        areaId: 1,
        urlLogo: "imgref",
      }).subscribe() }

  showModal(): void {
    document.getElementById('nuevo-socio-modal')?.classList.remove('hidden');
  }
}
