import { HttpClient } from '@angular/common/http';
import { SocioService } from '../SocioService/socioService.service';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import {
  AfterViewInit,
  Component,
  EventEmitter,
  HostListener,
  OnDestroy,
  OnInit,
  Output,
} from '@angular/core';
import { Router } from '@angular/router';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-dialog-body',
  templateUrl: './dialog-body.component.html',
  styleUrls: ['./dialog-body.component.css'],
})
export class DialogBodyComponent implements OnInit, OnDestroy {
  constructor(private socioService: SocioService, private router: Router) {}
  allSocios: any[] = [];
  provinciasArray: any[] = [];
  tipoDeSociosArray: any[] = [];
  tipoDeUsuariosArray: any[] = [];
  areasArray: any[] = [];
  fileName = '';
  imagenAEnviar: any;

  ngOnInit() { //Al inicializar el componente, te trae los datos de los arrays del servicio.
    this.obtenerTipoDeUsuario();
    this.obtenerTipoDeSocio();
    this.obtenerAreas();
    this.obtenerProvincias();

<<<<<<< HEAD

    this.socioService.prueba.emit(this.formData); //Emite el formulario, o sea le pasa los datos, para que el suscriptor los tenga

=======
    this.socioService.prueba.emit(this.formData);
>>>>>>> 652c39701efece04ace716ac399a79d6cd4f3200
  }

  private obtenerTipoDeUsuario() {
    if (this.tipoDeUsuariosArray.length == 0)
      this.socioService
        .getTipoDeUsuario()
        .subscribe((tipoDeUsuarioJSON: any) => {
          tipoDeUsuarioJSON.forEach((tipoDeUsuario: any) => {
            this.socioService.tipoDeUsuariosArray.push({
              nombre: tipoDeUsuario.nombreTipoUsuario,
              id: tipoDeUsuario.id,
            });
          });
          this.tipoDeUsuariosArray = this.socioService.tipoDeUsuariosArray;
        });
  }

  private obtenerTipoDeSocio() {
    this.socioService.getTipoDeSocio().subscribe((tipoDeSocioJSON: any) => {
      tipoDeSocioJSON.forEach((tipoDeSocio: any) => {
        this.socioService.tipoDeSociosArray.push({
          nombre: tipoDeSocio.nombreTipoSocio,
          id: tipoDeSocio.id,
        }); //nombreTipoSocio viene del back, asi se llama en el JSON.
      }); //Por algun motivo me los está trayendo duplicados, REVISAR.
      this.tipoDeSociosArray = this.socioService.tipoDeSociosArray;
    });
  }

  private obtenerAreas() {
    this.socioService.getAreas().subscribe((areasJSON: any) => {
      areasJSON.forEach((area: any) => {
        this.socioService.areasArray.push({ nombre: area.area, id: area.id });
        /** Acá revisar porque hay dato fantasma, no sabemos si es del back o del front el problema */
      });
      this.areasArray = this.socioService.areasArray;
    });
  }

  private obtenerProvincias() {
    this.socioService.getProvincias().subscribe((provinciasJSON: any) => {
      provinciasJSON.provincias.forEach((provincia: any) => {
        this.socioService.provincias.push({
          nombre: provincia.nombre,
          id: provincia.id,
        });
      });
      this.provinciasArray = this.socioService.provincias;
    });
  }

  ngOnDestroy(): void {
    /**  Al destruirse el component, te vacia los arrays. Idealmente, deberíamos desuscribirnos de los observer, pero como el update me rompía al desuscribirse entonces no me desuscribo*/
    this.allSocios = [];
    this.provinciasArray = [];
    this.tipoDeSociosArray = [];
    this.tipoDeUsuariosArray = [];
    this.areasArray = [];
  }

  //Los campos del array son NOMBRE y ID para polimorfismo.

  formData: any = new FormGroup({ //VALIDACIONES DE ANGULAR, DESPUÉS SE USAN EN EL HTML.
    id: new FormControl(null, null), //Ponemos el campo idTipoDeSocio y eso o no vale la pena? Saque el idProvincia
    username: new FormControl(null, [
      Validators.required,
      Validators.minLength(1),
      Validators.maxLength(30),
      Validators.pattern(/[a-zA-Z0-9]/g),
    ]),
    password: new FormControl(null, [
      Validators.required,
      Validators.minLength(8),
      Validators.maxLength(30),
    ]),
    tipoDeUsuario: new FormControl(null, Validators.required),
    nombreEmpresa: new FormControl(null, [
      Validators.required,
      Validators.minLength(3),
      Validators.maxLength(50),
      Validators.pattern(/[a-zA-Z ]/g),
    ]), //Siglas
    razonSocial: new FormControl(null, [
      Validators.required,
      Validators.minLength(1),
      Validators.maxLength(70),
      Validators.pattern(/[a-zA-Z \.]/g),
    ]), //Nombre completo
    telefono: new FormControl(null, [
      Validators.required,
      Validators.minLength(1),
      Validators.maxLength(300),
      Validators.pattern(/^(011|11|15|015)\d{8}(?:,(011|11|15|015)\d{8})*$/g),
    ]),
    mail: new FormControl(null, [
      Validators.required,
      Validators.minLength(10),
      Validators.maxLength(90),
      Validators.email,
    ]),
    cuit: new FormControl(null, [
      Validators.required,
      Validators.minLength(11),
      Validators.maxLength(13),
      Validators.pattern(
        /(20|23|24|27|30|33|34)([0-9]{9}|-[0-9]{8}-[0-9]{1})$/g
      ),
    ]),
    tipoDeSocio: new FormControl(null, Validators.required),
    urlSocio: new FormControl(null, [
      Validators.required,
      Validators.minLength(1),
      Validators.maxLength(500),
      Validators.pattern(
        /^(https?:\/\/|www\.)[A-Za-z0-9-._~:/?#[\]@!$&'()*+,;=%]+\.([A-Za-z]{2,}|xn--[A-Za-z0-9]+)/g
      ),
    ]),
    area: new FormControl(null, Validators.required),
    calle: new FormControl(null, [
      Validators.required,
      Validators.minLength(1),
      Validators.maxLength(100),
      Validators.pattern(/[a-zA-Z ]/g),
    ]),
    altura: new FormControl(null, [
      Validators.required,
      Validators.minLength(1),
      Validators.min(1),
      Validators.max(200000),
    ]),
    piso: new FormControl(null, [
      Validators.required,
      Validators.min(1),
      Validators.max(165),
    ]),
    codigoPostal: new FormControl(null, [
      Validators.required,
      Validators.minLength(1),
      Validators.maxLength(4),
    ]),
    provincia: new FormControl(null, Validators.required),
    urlLogo: new FormControl(null, [
      Validators.required,
      Validators.minLength(1),
      Validators.maxLength(90),
    ]),
  }); // Este form es el que esta vinculado al HTML.

<<<<<<< HEAD
  saveData(): void { /** Si id es nulo, entonces es un post, si está en editMode es un put y sino es solo vista (aunque creo que lo último ya no es necesario porque
   la vista de ver socio fue cambiada)*/
    const id = this.formData.get("id").value;
=======
  saveData(): void {
    // Creating the variable of each form control
    const id = this.formData.get('id').value;
>>>>>>> 652c39701efece04ace716ac399a79d6cd4f3200

    if (id == null) {
      this.socioService.saveUser(this.formData).subscribe();
    } else if (this.socioService.editMode) {
      this.socioService.guardado.emit(id);
    } else {
      this.socioService.editMode = true;
    }
    this.router.navigate(['']);
  }

  private isCuitValid(cuit: string): boolean {
    const regexCuit = /^(20|23|24|27|30|33|34)([0-9]{9}|-[0-9]{8}-[0-9]{1})$/g;
    return regexCuit.test(cuit);
  }


  private isValid() { /** No funciona, pero no sabemos por qué exactamente, los valores los obtiene bien igualmente*/
    // Esta función puede o no funcionar correctamente
    // Se supone que:
    // Si un valor es null, undefined, "" o está fuera de rango, la condición se hace verdadera
    // Luego se niega

    let username: string = this.formData.get('username').value;
    let password = this.formData.get('password').value;
    let tipoDeUsuario = this.formData.get('tipoDeUsuario').value; // nombre, id
    let nombreEmpresa: string = this.formData.get('nombreEmpresa').value;
    let razonSocial = this.formData.get('razonSocial').value;
    let telefono: string = this.formData.get('telefono').value;
    let mail = this.formData.get('mail').value;
    let cuit: string = this.formData.get('cuit').value;
    let tipoDeSocio = this.formData.get('tipoDeSocio').value; // nombre, id
    let urlSocio = this.formData.get('urlSocio').value;
    let area = this.formData.get('area').value; // nombre, id
    let calle: string = this.formData.get('calle').value;
    let altura: number = this.formData.get('altura').value;
    let piso: number = this.formData.get('piso').value;
    let codigoPostal: number = this.formData.get('codigoPostal').value;
    let provincia = this.formData.get('provincia').value; // nombre, id
    // let urlLogo = this.formData.get("urlLogo").value; //Esto está comentado pq sino para lo de la imagen capaz rompe
          //Lo que está comentado es porque estábamos probando cosas antes de la entrega

    // telefono: +54? (11)|11 1234-5678, +54? (11)|11 1234-?5679
    // const telefonoRegex = /^(011|11|15|015)\d{8}(?:,(011|11|15|015)\d{8})*$/g;
    // Se eliminan toodo menos los numeros, el + y la ,
    // luego se matchea con el regex y se vuelve a unir
    // telefono = telefono.trim().replace(/[^0-9,\+]/g, '').match(telefonoRegex)?.join('') || '';

    const mailRegex =
      /[a-zA-Z0-9][a-zA-Z0-9\.\+]*@([a-zA-Z\-0-9]+[\.]){1,6}[\.][a-zA-Z]{1,5}/g;
    //mail = mail.trim().match(mailRegex)?.join("") || "";

    //const urlRegex =
    ///^(https?:\/\/|www\.)[A-Za-z0-9-._~:/?#[\]@!$&'()*+,;=%]+\.([A-Za-z]{2,}|xn--[A-Za-z0-9]+)$/g;
    // urlSocio = urlSocio.trim().match(urlRegex)?.join("") || "";

    // Nota: faltan tildes, y la ñ
    return !(
      (
        username === undefined ||
        username === null ||
        username === '' ||
        username.length < 1 ||
        username.length > 30 ||
        //username.trim().match(/[^a-zA-Z0-9]/g) ||
        // password
        password === undefined ||
        password === null ||
        password.length < 8 ||
        password.length > 30 ||
        // tipoDeUsuario
        tipoDeUsuario === null ||
        tipoDeUsuario === '' ||
        tipoDeUsuario === undefined ||
        //this.tipoDeUsuariosArray.includes(tipoDeUsuario) === false ||
        //!this.tipoDeUsuariosArray.some(user => user.nombre === tipoDeUsuario.nombre && user.id === tipoDeUsuario.id) ||
        // nombreEmpresa
        nombreEmpresa === null ||
        nombreEmpresa === '' ||
        nombreEmpresa === undefined ||
        nombreEmpresa.length < 3 ||
        nombreEmpresa.length > 50 ||
        //nombreEmpresa.trim().match(/[^a-zA-Z ]/g) || // pepsi
        // razonSocial
        razonSocial === null ||
        razonSocial === '' ||
        razonSocial === undefined ||
        razonSocial.length < 1 ||
        razonSocial.length > 70 ||
        //razonSocial.trim().match(/[^a-zA-Z \.]/g) || // pepsi co SRL
        // telefono
        telefono === null ||
        telefono === '' ||
        telefono === undefined ||
        telefono.length < 1 ||
        telefono.length > 300 || // ~13
        // !telefono.trim().match(telefonoRegex)?.join('') ||
        // mail
        mail === null ||
        mail === '' ||
        mail === undefined ||
        mail.length < 10 ||
        mail.length > 90 ||
        // cuit
        cuit === null ||
        cuit === '' ||
        cuit === undefined ||
        cuit.length < 11 ||
        cuit.length > 13 ||
        !this.isCuitValid(cuit) ||
        // tipoDeSocio
        tipoDeSocio === null ||
        tipoDeSocio === '' ||
        tipoDeSocio === undefined ||
        //this.tipoDeSociosArray.includes(tipoDeSocio) === false ||
        // !this.tipoDeSociosArray.some(user => user.nombre === tipoDeSocio.nombre && user.id === tipoDeSocio.id) ||
        // urlSocio
        urlSocio === null ||
        urlSocio === '' ||
        urlSocio === undefined ||
        urlSocio.length < 1 ||
        urlSocio.length > 500 ||
        // area
        area === null ||
        area === '' ||
        area === undefined ||
        //this.areasArray.includes(area) === false ||
        // !this.areasArray.some(user => user.nombre === area.nombre && user.id === area.id) ||
        // calle
        calle === null ||
        calle === '' ||
        calle === undefined ||
        calle.length < 1 ||
        calle.length > 100 ||
        //calle.trim().match(/[^a-zA-Z ]/g) ||
        // altura
        altura === null ||
        altura === undefined ||
        altura < 1 ||
        // piso
        piso === null ||
        piso === undefined ||
        piso < 1 ||
        piso > 165 ||
        // codigoPostal
        codigoPostal === null ||
        codigoPostal === undefined ||
        codigoPostal < 1000 ||
        codigoPostal > 9999 ||
        // provincia
        provincia === null ||
        provincia === '' ||
        provincia === undefined
      ) // ||
      //this.provinciasArray.includes(provincia) === false ||
      //  !this.provinciasArray.some(user => user.nombre === provincia.nombre && user.id === provincia.id) // ||
      // urlLogo
      // urlLogo === null ||
      // urlLogo === "" ||
      // urlLogo === undefined ||
      // urlLogo.length < 1 ||
      // urlLogo.length > 90
    );
  }

  /** Se supone que esto tiene que ver con el cargar imagen, fijense si les ayuda y sino vuelenlo */
  /*onFileSelected(event: any) {

    const file:File = event.target.files[0];

        this.fileName = file.name;
        this.imagenAEnviar = file; //Le asigno el file y despues el formatear le da la forma de

       /* const fReader = new FileReader();
    fReader.readAsDataURL(this.formData.get('urlLogo').value);
    fReader.onloadend = (event) => {
      this.logo = event.target!.result;* El mostrar será para otro momento*/
}
