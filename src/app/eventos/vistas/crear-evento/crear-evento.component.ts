import { Component } from '@angular/core';
import { Clipboard } from '@angular/cdk/clipboard';
import { ApiServicioService } from '../../servicios/api-servicio.service';
import { baseErrors, tieneErrores, validarFormulario, modificarFormulario} from './validaciones';
@Component({
  selector: 'app-crear-evento',
  templateUrl: './crear-evento.component.html',
  styleUrls: ['./crear-evento.component.css']
})
export class CrearEventoComponent {
  /* Variables de formulario */
  flyer: string = ''; // URL de la imagen del flyer
  nombre: string = '';
  descripcion: string = '';
  fechaInicio: string = ''; // Formato 'dd/mm/yyyy '
  horaInicio: string = '';// Formato hh:mm:ss
  fechaFin: string = ''; // Formato 'dd/mm/yyyy '
  horaFin: string = '';// Formato hh:mm:ss
  urlInvitacion: string = 'https://meet.google.com/vzo-sxtq-nkc'; // URL para invitación
  departamento: number = 0; // ID del departamento
  tipoDeEvento: string = ''; // Por ejemplo, 'HIBRIDO'
  ubicacion: Ubicacion | null; // Permite que ubicacion sea null
  urlEncuentro: string | null; // URL para el encuentro
  /* Opciones de formulario */
  opcionesTipoEvento:string[];

  /*Valores defecto */
  ubicacionDefecto: Ubicacion;

  showModal:boolean = false;
  textoCopiado: string = '';
  errores: any;
  constructor(private api: ApiServicioService, private clipboard:Clipboard) {
    this.ubicacion = null; // Puedes inicializarla como null si no se proporciona
    this.urlEncuentro = null;
    this.horaFin = 'Ninguno';
    this.horaInicio = 'Ninguno';
    this.opcionesTipoEvento = ['VIRTUAL', 'PRESENCIAL', 'HIBRIDO']
    this.ubicacionDefecto = new Ubicacion();
    this.errores = baseErrors();
  }
  enviarFormulario() {
    let formulario = {
      flyer:this.flyer,
      nombre:this.nombre,
      descripcion:this.descripcion,
      fechaInicio:this.fechaInicio,
      horaInicio:this.horaInicio,
      fechaFin:this.fechaFin,
      horaFin:this.horaFin,
      urlInvitacion:this.urlInvitacion,
      departamento:this.departamento,
      tipoEvento:this.tipoDeEvento,
      ubicacion:this.ubicacion,
      urlEncuentro:this.urlEncuentro,
    };
    //validando los errores del formulario
    this.errores = validarFormulario(formulario);
    console.log("tiene errores: ", tieneErrores(this.errores));
    
    console.log("Formulario Antes: ",formulario);
    console.log("Formulario Despues: ",modificarFormulario(formulario));
    if(!tieneErrores(this.errores)){
      this.postEventoApi(modificarFormulario(formulario));
    }
  }

  valorCambiadoTipoEvento(){
    if(this.tipoDeEvento === this.opcionesTipoEvento[0]){//Virtual
      this.urlEncuentro = '';
      this.ubicacion = null;
    }
    if(this.tipoDeEvento === this.opcionesTipoEvento[1]){//Presencial
      this.ubicacion = this.ubicacionDefecto;
      this.urlEncuentro = null;
    }
    if(this.tipoDeEvento === this.opcionesTipoEvento[2]){//Hibrido
      this.ubicacion = this.ubicacionDefecto;
      this.urlEncuentro = '';
    }
  }
  mostrarModal(){ this.showModal = true; }
  ocultarModal(){ this.showModal = false; }
  copiarPortapapeles(){
    this.clipboard.copy(this.urlInvitacion);
    this.textoCopiado = 'Copiado al Portapapeles..'
    setTimeout(() => { this.textoCopiado = '';}, 1000); // Espera un segundo (1000 ms)
  }
  generarTiempos(): string[] {
    const tiempos: string[] = ['Ninguno'];

    for (let hora = 0; hora < 24; hora++) {
      for (let minuto = 0; minuto < 60; minuto += 30) {
        const horaStr = hora.toString().padStart(2, '0');
        const minutoStr = minuto.toString().padStart(2, '0');
        const segundoStr = '00'; // Los segundos siempre son 00 en este caso
        tiempos.push(`${horaStr}:${minutoStr}:${segundoStr}`);
      }
    }

    return tiempos;
  }


  /*METODOS PARA FORMULARIOS */
  postEventoApi(datos: any){
    this.api.postEvento(
      datos,
      (response) => { console.log('Departamento creado exitosamente', response); this.mostrarModal();},// Puedes realizar acciones adicionales en caso de éxito
      (error) => { console.error('Error al crear el departamento', error); }// Puedes manejar el error de la manera que desees
    );
  }
}




export class Ubicacion {
  provincia: string = '';
  localidad: string = '';
  calle: string = '';
  altura: number = 0;
  piso: number = 0;
  codigoPostal: number = 0;
}