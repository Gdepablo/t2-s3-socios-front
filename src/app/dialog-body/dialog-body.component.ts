import { HttpClient } from '@angular/common/http';
import { SocioService } from '../SocioService/socioService.service';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { Component, HostListener, OnDestroy, OnInit} from "@angular/core";
import { Router } from '@angular/router';

@Component({
  selector: 'app-dialog-body',
  templateUrl: './dialog-body.component.html',
  styleUrls: ['./dialog-body.component.css'],
})
export class DialogBodyComponent implements OnInit, OnDestroy {
  constructor(private socioService: SocioService, private router: Router) {
  }
  editMode:boolean = false
  allSocios: any[] = []
  provinciasArray: any[] = []
  tipoDeSociosArray: any[] = []
  tipoDeUsuariosArray:any[] = []
  areasArray: any[] = []
  disableSaveButton: boolean = false

  ngOnInit() {  //Tengo la sensación de que el array NO se vacia.
    this.obtenerTipoDeUsuario();
    this.obtenerTipoDeSocio();
    this.obtenerAreas();
    this.obtenerProvincias();

    this.socioService.prueba.emit(this.formData)
  }

  private obtenerTipoDeUsuario() {
    if(this.tipoDeUsuariosArray.length == 0)
    this.socioService.getTipoDeUsuario().subscribe((tipoDeUsuarioJSON: any) => {
      tipoDeUsuarioJSON.forEach((tipoDeUsuario: any) => {
        this.socioService.tipoDeUsuariosArray.push({ nombre: tipoDeUsuario.nombreTipoUsuario, id: tipoDeUsuario.id });
      });
      this.tipoDeUsuariosArray = this.socioService.tipoDeUsuariosArray;
    });
  }

  private obtenerTipoDeSocio() {
    this.socioService.getTipoDeSocio().subscribe((tipoDeSocioJSON: any) => {
      tipoDeSocioJSON.forEach((tipoDeSocio: any) => {
        this.socioService.tipoDeSociosArray.push({ tipoDeSocio: tipoDeSocio.nombreTipoSocio, id: tipoDeSocio.id }); //nombreTipoSocio viene del back, asi se llama en el JSON.
      }); //Por algun motivo me los está trayendo duplicados, REVISAR. ES SOLO EN EL UPDATE. EN EL VER NO PASA.
      this.tipoDeSociosArray = this.socioService.tipoDeSociosArray;
    });
  }

  private obtenerAreas() {
    this.socioService.getAreas().subscribe((areasJSON: any) => {
      areasJSON.forEach((area: any) => {
        this.socioService.areasArray.push({ area: area.area, id: area.id });
      });
      this.areasArray = this.socioService.areasArray;
    });
  }

  private obtenerProvincias() {
    this.socioService.getProvincias().subscribe((provinciasJSON: any) => {
      provinciasJSON.provincias.forEach((provincia: any) => {
        this.socioService.provincias.push({ nombre: provincia.nombre, id: provincia.id });
      });
      this.provinciasArray = this.socioService.provincias;
    });
  }

  ngOnDestroy(): void { 
    console.log(this.allSocios)
      this.allSocios = []
      console.log(this.allSocios)
      console.log(this.provinciasArray)
      this.provinciasArray = []
      console.log(this.provinciasArray)
      this.tipoDeSociosArray = []
      this.tipoDeUsuariosArray = []
      this.areasArray = []
  }

  formData: any = new FormGroup({
    id: new FormControl(null,null), //Ponemos el campo idTipoDeSocio y eso o no vale la pena? Saque el idProvincia
    username: new FormControl(null,[Validators.required, Validators.minLength(1), Validators.maxLength(30)]),
    password: new FormControl(null,[Validators.required, Validators.minLength(8), Validators.maxLength(30)]),
    tipoDeUsuario: new FormControl(null,Validators.required),
    nombreEmpresa: new FormControl(null,[Validators.required, Validators.minLength(3), Validators.maxLength(50)]), //Siglas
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
  

  saveData(): void {

    if(this.formData.get('id').value != null ){
      if(this.editMode == true) {
      this.socioService.updateUser(this.formData.get('id').value, this.formData).subscribe();
      }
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
