import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-view-modal',
  templateUrl: './view-modal.component.html',
  styleUrls: ['./view-modal.component.css']
})
export class ViewModalComponent {
  @Input() showModal: boolean = false;
  @Input() infoReservas:any;
  @Output() closeModal = new EventEmitter<void>();

  
  estado:number;

  constructor(){
    this.estado=0;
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
        return 'estado-desconocido';
    }
  }
  cerrarModal(): void {
    this.showModal = false;
    this.closeModal.emit();
  }
}
