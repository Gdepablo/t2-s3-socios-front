import { Component,OnInit  } from '@angular/core';
import {ApiServicioService} from '../../servicios/api-servicio.service';
import { ActivatedRoute } from '@angular/router';

export interface Usuario{
  id:number,
  nombre:string
}
export interface FormularioRegristroEnviar{
  nombre: string,
  apellido: string,
  email: string,
  organizacion: string,
  invitadoPor: number //id usuario
}
@Component({
  selector: 'app-registarse-formulario-evento',
  templateUrl: './registarse-formulario-evento.component.html',
  styleUrls: ['./registarse-formulario-evento.component.css']
})

export class RegistarseFormularioEventoComponent implements OnInit {
  parametro:string;
  campos = ['input','input1', 'input2', 'input3','input4'];
  formularioRegistro: FormularioRegristroEnviar;
  usuariosObtenidos:Array<Usuario>;
  constructor(private servicioAPI:ApiServicioService,private route: ActivatedRoute){
    //para capturar el id de la ruta donde estamos y pedir con un get el evento segun id
    this.parametro="";
    this.usuariosObtenidos=[]
    this.formularioRegistro = {
      nombre: '',
      apellido: '',
      email: '',
      organizacion: '',
      invitadoPor:0 // Puedes asignar el valor correcto según tu lógica
    };
    this.obtenerId();
  }

  ngOnInit(): void {
    this.getUsuarios();
  }
  public obtenerId(){
    this.route.paramMap.subscribe(params => {
      let id = params.get('id');
      this.parametro = id? id: "" ; // 'id' es el nombre del parámetro definido en la ruta
      console.log("Parametro: ", this.parametro);
    });
    //se llama al proximo - llamar evento por su ID
    
  }

  enviarDatos() {
    const hayCampoInvalido = this.campos.some(id => this.esCampoInvalido(id));

    if (hayCampoInvalido) {
      console.log('Al menos un campo está vacío. No se pueden enviar los datos.');
    } else {
      // Todos los campos están llenos, puedes enviar los datos y hacer el  servicio POST al 
      //backend
      console.log('Todos los campos están llenos. Enviar datos...');
      console.log(this.formularioRegistro);
    }
  }
  esCampoInvalido(id: string): boolean {
    const valorInput = (document.getElementById(id) as HTMLInputElement).value;
    return valorInput.trim() === '';
  }
  getUsuarios() {
    this.servicioAPI.getUsuarios(
      (data) => {
        // Manejar los datos obtenidos del servicio aquí
        console.log('Usuarios obtenidos:', data);
        this.usuariosObtenidos=data;
      },
      (error) => {
        // Manejar el error aquí si es necesario
        console.error('Error al obtener usuarios:', error);
      }
    );
  }
  
}
