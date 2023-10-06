import { HttpClient } from '@angular/common/http';
import { SocioService } from '../SocioService/socioService.service';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { Component, OnInit} from "@angular/core";
import { Router } from '@angular/router';
import { environment } from 'src/environments/environment.development';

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
  tipoDeSociosArray: any[] = []
  tipoDeUsuariosArray:any[] = []
  areasArray: any[] = []
  disableSaveButton: boolean = false

  ngOnInit() { 
    this.formData.patchValue({
      tipoDeUsuario: null,
      tipoDeSocio: null,
      area: null,
      provincia: null, //Ahora que no es enum chequear si esto es necesario
    })

    this.socioService.prueba.emit(this.formData)
  }

  formData: any = new FormGroup({
    id: new FormControl(null,null),
    idProvincia: new FormControl(null,null),
    username: new FormControl(null,[Validators.required, Validators.minLength(1), Validators.maxLength(30)]),
    password: new FormControl(null,[Validators.required, Validators.minLength(8), Validators.maxLength(30)]),
    tipoDeUsuario: new FormControl(null,Validators.required),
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

  TipoDeUsuario = this.socioService.getTipoDeUsuario().subscribe((tipoDeUsuarioJSON: any) => { //Consume el endpoint del back de areas y lo agrega al array. 
    tipoDeUsuarioJSON.forEach((tipoDeUsuario: any) => {
    this.socioService.tipoDeUsuariosArray.push({nombre: tipoDeUsuario.nombreTipoDeUsuario, id: tipoDeUsuario.id});
  })
  this.tipoDeUsuariosArray = this.socioService.tipoDeUsuariosArray;
})

TipoDeSocio = this.socioService.getTipoDeSocio().subscribe((tipoDeSocioJSON: any) => { //Consume el endpoint del back de areas y lo agrega al array. 
  tipoDeSocioJSON.forEach((tipoDeSocio: any) => {
  this.socioService.tipoDeSociosArray.push({tipoDeSocio: tipoDeSocio.nombreTipoSocio, id: tipoDeSocio.id}); //nombreTipoSocio viene del back, asi se llama en el JSON.
})
this.tipoDeSociosArray= this.socioService.tipoDeSociosArray;
})


  Area = this.socioService.getAreas().subscribe((areasJSON: any) => { //Consume el endpoint del back de areas y lo agrega al array. 
    areasJSON.forEach((area: any) => {
    this.socioService.areasArray.push({area: area.area, id: area.id});
  })
  this.areasArray = this.socioService.areasArray;
})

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
