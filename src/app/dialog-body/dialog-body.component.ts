import { HttpClient } from "@angular/common/http";
import { SocioService } from "../SocioService/socioService.service";
import { FormBuilder, FormGroup, FormControl, Validators, FormArray } from "@angular/forms";
import { AfterContentInit,AfterViewInit, Component, EventEmitter, HostListener, OnDestroy, OnInit, Output } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { Subject } from "rxjs";
import { encontrarNombrePorId } from "../eventos/vistas/crear-evento/funciones";

@Component({
  selector: "app-dialog-body",
  templateUrl: "./d.html",
  styleUrls: ["./dialog-body.component.css"],
})
export class DialogBodyComponent implements OnInit, OnDestroy {

  constructor(
    private socioService: SocioService,
    private router: Router,
    private route: ActivatedRoute,
    private fb: FormBuilder
  ) {
    this.parametro="";
    this.isLoadding = false;
    this.showModal = false;
    this.exitoEnvio = false;
      this.fallaEnvio = false;
  }
  allSocios: any[] = [];
  provinciasArray: any[] = [];
  localidadesArray: any[] = [];
  tipoDeSociosArray: any[] = [];
  tipoDeUsuariosArray: any[] = [];
  areasArray: any[] = [];
  disableSaveButton: boolean = false;
  fileName = '';
  imagenAEnviar: any
  modoEditar : boolean = this.socioService.editMode;
  parametro: string;
  isLoadding: boolean;
  showModal: boolean;

  showOptions = false;
  selectedOptions: number[] = [];

  exitoEnvio: boolean;
  fallaEnvio: boolean;
  ngOnInit() {
    //Tengo la sensación de que el array NO se vacia.
    //this.obtenerTipoDeUsuario();
    if(this.modoEditar){
      this.obtenerId();
    }
    this.obtenerTipoDeSocio();
    this.obtenerAreas();
    this.obtenerProvincias();

    this.socioService.prueba.emit(this.formData);
  }

  public obtenerId(){
    this.route.paramMap.subscribe(params => {
      let id = params.get('id');
      this.parametro = id? id: "" ; // 'id' es el nombre del parámetro definido en la ruta
      console.log("Parametro: ", this.parametro);
    });
    //se llama al proximo - llamar evento por su ID
    this.getSocio();
  }
  reinicairEstados(){ this.exitoEnvio = false; this.fallaEnvio = false; }
  ocultarModal(){ this.showModal = false; this.reinicairEstados(); }

  getSocio(){
    this.socioService.getUserById(this.parametro).subscribe((usuario: any) => {
      this.socioService.patchearFormulario(this.formData, usuario);
    });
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
      
      this.socioService.tipoDeSociosArray = [];
      tipoDeSocioJSON.forEach((tipoDeSocio: any) => {
        this.socioService.tipoDeSociosArray.push({
          nombre: tipoDeSocio.nombreTipoSocio,
          id: tipoDeSocio.id,
        }); //nombreTipoSocio viene del back, asi se llama en el JSON.
      }); //Por algun motivo me los está trayendo duplicados, REVISAR.
      
      this.tipoDeSociosArray = this.socioService.tipoDeSociosArray;
      this.formData.get('tipoDeSocio').setValue(this.setearSelect(this.formData.get('tipoDeSocio').value, this.tipoDeSociosArray));
    });
  }

  private obtenerAreas() {
    this.socioService.areasArray = [];
    this.socioService.getAreas().subscribe((areasJSON: any) => {
      areasJSON.forEach((area: any) => {
        this.socioService.areasArray.push({ nombre: area.area, id: area.id });
      });
      this.areasArray = this.socioService.areasArray;
      console.log(this.formData.get('area'));
      let areasU = this.formData.get('area').value;
      console.log(this.selectedOptions);
      areasU.forEach((area : any) => {
        this.selectedOptions.push(this.setearSelect(area, this.areasArray));
      });

      this.formData.get('area').clear();
      
    });
  }
  
  private obtenerProvincias() {
    let listado: any[] = [];
    this.socioService.getProvincias().subscribe((provinciasJSON: any) => {
      provinciasJSON.forEach((provincia: any) => {
        listado.push({
          nombre: provincia.nombre,
          id: provincia.id,
        });
      });
      this.socioService.provincias = listado;
      this.provinciasArray = this.socioService.provincias;
      console.log(this.formData.get('provincia'));
      this.formData.get('provincia').setValue(this.setearSelect(this.formData.get('provincia').value, this.provinciasArray));
      if(this.formData.get('provincia').value){
        this.obtenerLocalidades(this.formData.get('provincia').value)
      }
    });
    
  }

  cambioProvincia(value: any) {
    this.obtenerLocalidades(value);
  }

  obtenerLocalidades(idProvincia: any){
    
    this.socioService.getLocalidades(idProvincia).subscribe((data: any) => {
      this.socioService.localidades = [];
      data.forEach((localidad: any) => {
        this.socioService.localidades.push({
          nombre: localidad.nombre,
          id: localidad.id,
        });
      });
      this.localidadesArray = this.socioService.localidades;
      console.log(this.formData.get('localidad'));
      this.formData.get('localidad').setValue(this.setearSelect(this.formData.get('localidad').value, this.localidadesArray));
    });
  }

  ngOnDestroy(): void {
    this.allSocios = [];
    this.provinciasArray = [];
    //this.tipoDeSociosArray = [];
    this.tipoDeUsuariosArray = [];
    this.areasArray = [];
  }
  
  //Los campos del array son NOMBRE y ID para polimorfismo.

  formData: any = new FormGroup({
    id: new FormControl(null, null), //Ponemos el campo idTipoDeSocio y eso o no vale la pena? Saque el idProvincia
    /*username: new FormControl(null, [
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
    tipoDeUsuario: new FormControl(null, Validators.required),*/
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
      Validators.maxLength(300)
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
        /(20|23|24|27|30|33|34)([0-9]{9}|-[0-9]{8}-[0-9]{1})$/g,
      ),
    ]),
    tipoDeSocio: new FormControl(null, Validators.required),
    urlSocio: new FormControl(null, [
      Validators.minLength(1),
      Validators.maxLength(500),
      Validators.pattern(/^(https?:\/\/|www\.)?[A-Za-z0-9-._~:/?#[\]@!$&'()*+,;=%]+\.([A-Za-z]{2,}|xn--[A-Za-z0-9]+)/g)
    ]),
    area: new FormArray([]),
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
      Validators.minLength(1),
      Validators.maxLength(10),
    ]),
    codigoPostal: new FormControl(null, [
      Validators.minLength(1),
      Validators.maxLength(10),
    ]),
    provincia: new FormControl(null, Validators.required),
    localidad: new FormControl(null, Validators.required),
    urlLogo: new FormControl(null,null)
  }); // Este form es el que esta vinculado al HTML.

  saveData(): void {
    // Creating the variable of each form control
    const id = this.formData.get("id").value;
    this.setearDatos();

    console.log(this.formData);
    if (id == null) {
      this.socioService.saveUser(this.formData).subscribe({ 
        next: (response : any) => {

          console.log(response);
          if(this.imagenAEnviar){
            console.log("voy a enviar imagen");
            this.saveImagen(this.imagenAEnviar, response.id);
          }
          this.showModal = true;
          this.exitoEnvio = true;
        },
        error : (e) => {this.showModal = true; this.fallaEnvio = true;}
        
      });
    } else if (this.socioService.editMode) {
      
      if(this.imagenAEnviar){
        console.log("voy a enviar imagen");
        this.saveImagen(this.imagenAEnviar, id);
      }
      this.socioService.guardado.emit(id);
    } else {
      this.socioService.editMode = true;
    }
    //this.router.navigate([""]); //TODO crear modal antes de redirigir
  }

  setearDatos(){
    console.log(this.selectedOptions);
    this.formData.get('provincia').setValue(encontrarNombrePorId(this.provinciasArray, parseInt(this.formData.get('provincia').value)))
    this.formData.get('localidad').setValue(encontrarNombrePorId(this.localidadesArray, parseInt(this.formData.get('localidad').value)))
    //this.formData.get("area").setValue(this.selectedOptions);
    
    const areaFormArray = this.formData.get('area') as FormArray;

    areaFormArray.clear();

    // Agrega cada número al FormArray
    this.selectedOptions.forEach(numero => {
      areaFormArray.push(this.fb.control(numero));
    });

    console.log(this.formData.get('provincia').value);
    console.log(this.formData.get('localidad').value);
    console.log(this.formData.get('area'));
  }

  saveImagen(imagen : File, id : number){
    const formData = new FormData();
    formData.append('imagen', imagen);

    this.socioService.saveImagen(formData, id).subscribe()
  }

  onFileSelected(event: any) {
    const selectedFile = event.target.files[0];
    this.imagenAEnviar = selectedFile;
  }

  setearSelect(string : string, array : any) {
    return array.find((item : any ) => item.nombre === string).id;
  }
  

  mostrar(){
    console.log(this.socioService.editMode);
  }

  toggleOptions(): void { this.showOptions = !this.showOptions; }

  toggleOption(optionId: number): void {
    // Verifica si la opción ya está seleccionada
    const index = this.selectedOptions.indexOf(optionId);
    // Si la opción ya está seleccionada, quítala de la lista, de lo contrario, agrégala
    if (index !== -1) { this.selectedOptions.splice(index, 1);} 
    else { this.selectedOptions.push(optionId); }
  }

}
