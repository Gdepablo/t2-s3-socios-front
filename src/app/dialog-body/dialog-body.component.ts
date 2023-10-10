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
    // Creating the variable of each form control
    const id = this.formData.get('id').value;
    let username: string = this.formData.get('username').value;
    let password = this.formData.get('password').value;
    let tipoDeUsuario = this.formData.get('tipoDeUsuario').value;
    let nombreEmpresa: string = this.formData.get('nombreEmpresa').value;
    let razonSocial = this.formData.get('razonSocial').value;
    let telefono: string = this.formData.get('telefono').value;
    let mail = this.formData.get('mail').value;
    let cuit = this.formData.get('cuit').value;
    let tipoDeSocio = this.formData.get('tipoDeSocio').value;
    let urlSocio = this.formData.get('urlSocio').value;
    let area = this.formData.get('area').value;
    let calle = this.formData.get('calle').value;
    let altura = this.formData.get('altura').value;
    let piso = this.formData.get('piso').value;
    let codigoPostal = this.formData.get('codigoPostal').value;
    let provincia = this.formData.get('provincia').value;
    let urlLogo = this.formData.get('urlLogo').value;

    // Sanitizing the data
    // username: trim, lowercase, only letters and numbers
    // username = username.trim().toLowerCase().replace(/[^a-zA-Z0-9]/g, '');
    // nombreEmpresa: trim, only letters and numbers

    // telefono: +54? (11)|11 1234-5678, +54? (11)|11 1234-?5679
    const telefonoRegex = /(\+?[\d]{1,4})?[\d]{1,4}(\d{4,10})/g;
    // Se eliminan todo menos los numeros, el + y la ,
    // luego se matchea con el regex y se vuelve a unir
    telefono = telefono.replace(/[^0-9,\+]/g, '').match(telefonoRegex)?.join('') || '';

    let isFormValid: boolean = true;

    // Validating the form
    if (
    // username
    username === null || username === '' || username === undefined || username.length < 1 || username.length > 30 ||
    username.match(/[^a-zA-Z0-9]/g) ||
    // password
    password === null || password === '' || password === undefined || password.length < 8 || password.length > 30 ||
    // tipoDeUsuario
    tipoDeUsuario === null || tipoDeUsuario === '' || tipoDeUsuario === undefined || this.tipoDeUsuariosArray.includes(tipoDeUsuario) === false ||
    // nombreEmpresa
    nombreEmpresa === null || nombreEmpresa === '' || nombreEmpresa === undefined || nombreEmpresa.length < 3 || nombreEmpresa.length > 50 ||
    nombreEmpresa.match(/[^a-zA-Z ]/g) ||  // pepsi
    // razonSocial
    razonSocial === null || razonSocial === '' || razonSocial === undefined || razonSocial.length < 1 || razonSocial.length > 70 ||
    razonSocial.match(/[^a-zA-Z .]/g) ||  // pepsi co SRL
    // telefono
    telefono === null || telefono === '' || telefono === undefined || telefono.length < 1 || telefono.length > 30 ||
    // telefono.match(/[^0-9,+\(\) \-]/g) || // +54 (11) 1234-5678, +54 (11) 1234-5679
    // 
    // mail
    mail === null || mail === '' || mail === undefined || mail.length < 10 || mail.length > 90 ||
    // cuit
    cuit === null || cuit === '' || cuit === undefined || cuit.length < 1 || cuit.length > 12 ||
    // tipoDeSocio
    tipoDeSocio === null || tipoDeSocio === '' || tipoDeSocio === undefined || this.tipoDeSociosArray.includes(tipoDeSocio) === false ||
    // urlSocio
    urlSocio === null || urlSocio === '' || urlSocio === undefined || urlSocio.length < 1 || urlSocio.length > 50 ||
    // area
    area === null || area === '' || area === undefined || this.areasArray.includes(area) === false ||
    // calle
    calle === null || calle === '' || calle === undefined || calle.length < 1 || calle.length > 100 ||
    // altura
    altura === null || altura === '' || altura === undefined || altura.length < 1 || altura.length > 4 ||
    // piso
    piso === null || piso === '' || piso === undefined || piso.length < 1 || piso.length > 4 ||
    // codigoPostal
    codigoPostal === null || codigoPostal === '' || codigoPostal === undefined || codigoPostal.length < 1 || codigoPostal.length > 4 ||
    // provincia
    provincia === null || provincia === '' || provincia === undefined || this.provinciasArray.includes(provincia) === false ||
    // urlLogo
    urlLogo === null || urlLogo === '' || urlLogo === undefined || urlLogo.length < 1 || urlLogo.length > 90) {
      isFormValid = false;
    }

    if (id === null && isFormValid) {
      this.socioService.saveUser(this.formData).subscribe();
    } else if (this.editMode === true && isFormValid) {
      this.socioService.updateUser(this.formData.get('id').value, this.formData).subscribe();
    } else {
      this.editMode = true
    }
    this.router.navigate(['']);
  }
}
