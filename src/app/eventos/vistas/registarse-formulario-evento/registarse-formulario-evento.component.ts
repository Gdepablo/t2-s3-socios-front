import { Component } from '@angular/core';
import {ApiServicioService} from '../../servicios/api-servicio.service'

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
export class RegistarseFormularioEventoComponent {
  campos = ['input','input1', 'input2', 'input3','input4'];
  formularioRegistro: FormularioRegristroEnviar;
  usuario:Array<Usuario>;
  constructor(private servicioAPI:ApiServicioService){
    this.usuario=[
      {
        id:0,
        nombre:'Seleccionar'
      },{
        id:1,
        nombre:'alexander'
      }
    ]
    this.formularioRegistro = {
      nombre: '',
      apellido: '',
      email: '',
      organizacion: '',
      invitadoPor:0 // Puedes asignar el valor correcto según tu lógica
    };
  }

  ngOnInit(): void {
    this.getUsuarios();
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
    this.servicioAPI.getUsuarios().subscribe(
      (data) => {
        // Manejar los datos obtenidos del servicio aquí
        data=this.usuario;
        console.log('Listado de usuarios básico:', data);
      },
      (error) => {
        console.error('Error al obtener el listado de usuarios básico:', error);
      }
    );
  }
  
}
