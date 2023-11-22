import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
@Component({
  selector: 'app-edit-modal',
  templateUrl: './edit-modal.component.html',
  styleUrls: ['./edit-modal.component.css']
})
export class EditModalComponent implements OnInit {
  @Input() showModalEdit: boolean = false;
  @Input() infoReservas:any;
  @Output() closeModal = new EventEmitter<void>();

  estado:number;
  estados = [
    { id: 0, nombre: 'cancelado' },
    { id: 1, nombre: 'pendiente' },
    { id: 2, nombre: 'aceptado' },
    { id: 3, nombre: 'aceptado parcial' },
    { id: 4, nombre: 'rechazado' }
  ];
  
  estadoSeleccionado: number;
  constructor(){
    this.estado=0;
    this.estadoSeleccionado=0;
  }
  ngOnInit() {
    // Establecer el valor inicial basado en infoReservas.estado.id
    // Por ejemplo, asumamos que infoReservas.estado.id ya tiene un valor asignado
    this.estadoSeleccionado =0;
  }
  cerrarModal(): void {
    this.showModalEdit = false;
    this.closeModal.emit();
  }
  getClasePorEstado(estado: number): string {
    switch (estado) {
      case 0:
        return 'estado-cancelado';
      case 1:
        return 'estado-pendiente';
      case 2:
        return 'estado-aceptado';
      case 3:
        return 'estado-aceptado-parcial';
      case 4:
        return 'estado-rechazado';
      default:
        console.log("Estado desconocido: ", estado);
        return 'estado-desconocido';
    }
  
  }
  
  cambiarEstado() {
    console.log('Nuevo estado seleccionado:', this.estadoSeleccionado);
    
  }
}
