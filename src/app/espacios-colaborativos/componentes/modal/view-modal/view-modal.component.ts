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

  
  estado:string;

  constructor(){
    this.estado="";
  }
  getClasePorEstado(estado: string): string {
    if (estado === 'aceptado') {
      return 'estado-aceptado';
    } else if (estado === 'pendiente') {
      return 'estado-pendiente';
    } else {
      return 'estado-rechazado';
    }
  }
  cerrarModal(): void {
    this.showModal = false;
    this.closeModal.emit();
  }
}
