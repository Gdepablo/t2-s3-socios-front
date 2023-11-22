"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.EditModalComponent = void 0;
var core_1 = require("@angular/core");
var EditModalComponent = /** @class */ (function () {
    function EditModalComponent() {
        this.showModalEdit = false;
        this.closeModal = new core_1.EventEmitter();
        this.estados = [
            { id: 0, nombre: 'cancelado' },
            { id: 1, nombre: 'pendiente' },
            { id: 2, nombre: 'aceptado' },
            { id: 3, nombre: 'aceptado parcial' },
            { id: 4, nombre: 'rechazado' }
        ];
        this.estado = 0;
        this.estadoSeleccionado = 0;
    }
    EditModalComponent.prototype.ngOnInit = function () {
        // Establecer el valor inicial basado en infoReservas.estado.id
        // Por ejemplo, asumamos que infoReservas.estado.id ya tiene un valor asignado
        this.estadoSeleccionado = 0;
    };
    EditModalComponent.prototype.cerrarModal = function () {
        this.showModalEdit = false;
        this.closeModal.emit();
    };
    EditModalComponent.prototype.getClasePorEstado = function (estado) {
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
    };
    EditModalComponent.prototype.cambiarEstado = function () {
        console.log('Nuevo estado seleccionado:', this.estadoSeleccionado);
    };
    __decorate([
        core_1.Input()
    ], EditModalComponent.prototype, "showModalEdit");
    __decorate([
        core_1.Input()
    ], EditModalComponent.prototype, "infoReservas");
    __decorate([
        core_1.Output()
    ], EditModalComponent.prototype, "closeModal");
    EditModalComponent = __decorate([
        core_1.Component({
            selector: 'app-edit-modal',
            templateUrl: './edit-modal.component.html',
            styleUrls: ['./edit-modal.component.css']
        })
    ], EditModalComponent);
    return EditModalComponent;
}());
exports.EditModalComponent = EditModalComponent;
