"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.ViewModalComponent = void 0;
var core_1 = require("@angular/core");
var ViewModalComponent = /** @class */ (function () {
    function ViewModalComponent() {
        this.showModal = false;
        this.closeModal = new core_1.EventEmitter();
        this.estado = 0;
    }
    ViewModalComponent.prototype.getClasePorEstado = function (estado) {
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
    };
    ViewModalComponent.prototype.cerrarModal = function () {
        this.showModal = false;
        this.closeModal.emit();
    };
    __decorate([
        core_1.Input()
    ], ViewModalComponent.prototype, "showModal");
    __decorate([
        core_1.Input()
    ], ViewModalComponent.prototype, "infoReservas");
    __decorate([
        core_1.Output()
    ], ViewModalComponent.prototype, "closeModal");
    ViewModalComponent = __decorate([
        core_1.Component({
            selector: 'app-view-modal',
            templateUrl: './view-modal.component.html',
            styleUrls: ['./view-modal.component.css']
        })
    ], ViewModalComponent);
    return ViewModalComponent;
}());
exports.ViewModalComponent = ViewModalComponent;
