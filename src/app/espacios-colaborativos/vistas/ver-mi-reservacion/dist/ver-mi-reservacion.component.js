"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.Campo = exports.VerMiReservacionComponent = void 0;
var core_1 = require("@angular/core");
var VerMiReservacionComponent = /** @class */ (function () {
    function VerMiReservacionComponent(api) {
        this.api = api;
        this.exitoBusqueda = false;
        this.errorBusqueda = false;
        this.loadding = false;
        this.inputCodigo = new Campo('');
        this.reserva = null;
    }
    VerMiReservacionComponent.prototype.ngOnInit = function () {
    };
    VerMiReservacionComponent.prototype.colsutarReserva = function () {
        this.loadding = true;
        if (this.inputCodigo.esValido()) {
            this.loadding = false;
            this.obtenerReservacion();
        }
        this.loadding = false;
    };
    VerMiReservacionComponent.prototype.resetearVista = function () {
        this.exitoBusqueda = false;
        this.errorBusqueda = false;
        this.loadding = false;
        this.inputCodigo.reiniciarValor();
        this.reserva = null;
    };
    VerMiReservacionComponent.prototype.closeError = function () { this.errorBusqueda = false; };
    VerMiReservacionComponent.prototype.personalizarFecha = function (fecha) {
        var _a = fecha.split('-'), anio = _a[0], mes = _a[1], dia = _a[2];
        return dia + "/" + mes + "/" + anio;
    };
    //Llamadas a la API
    VerMiReservacionComponent.prototype.obtenerReservacion = function () {
        var _this = this;
        this.api.obtenerReservacion(this.inputCodigo.obtenerValor(), function (data) { _this.reserva = data; _this.exitoBusqueda = true; _this.errorBusqueda = false; }, function () { _this.errorBusqueda = true; });
    };
    VerMiReservacionComponent.prototype.mensajePorEstado = function (id) {
        return mensaje[id];
    };
    VerMiReservacionComponent = __decorate([
        core_1.Component({
            selector: 'app-ver-mi-reservacion',
            templateUrl: './ver-mi-reservacion.component.html',
            styleUrls: ['./ver-mi-reservacion.component.css']
        })
    ], VerMiReservacionComponent);
    return VerMiReservacionComponent;
}());
exports.VerMiReservacionComponent = VerMiReservacionComponent;
var mensaje = {
    1: 'Actualmente, estamos procesando tu solicitud y la estamos revisando cuidadosamente.',
    2: '¡Enhorabuena! Tu reserva ha sido Aceptada y estamos emocionados de tenerte con nosotros.',
    3: '¡Buenas Noticias! Tu reserva ha sido Aceptada, pero parcialmente..',
    4: 'Lamentablemente... Tu reserva ha sido Rechazada.',
    5: 'Esta reserva ha sido cancelada...'
};
var Campo = /** @class */ (function () {
    function Campo(valorInicial) {
        if (valorInicial === void 0) { valorInicial = ''; }
        this.touched = false;
        this.valor = valorInicial;
    }
    Campo.prototype.fieldTouched = function () {
        this.touched = true;
    };
    Campo.prototype.reiniciarValor = function () {
        this.valor = '';
        this.touched = false;
    };
    Campo.prototype.tieneError = function () {
        return this.touched && this.valor.trim() === '';
    };
    Campo.prototype.mensajeError = function () {
        return this.touched && this.valor === '' ? 'El Campo es Requerido' : this.tieneError() ? 'Codigo de Reserva Invalido' : '';
    };
    Campo.prototype.obtenerValor = function () {
        return this.valor;
    };
    Campo.prototype.cambiarValor = function (nuevo) {
        this.valor = nuevo;
    };
    Campo.prototype.esValido = function () {
        this.fieldTouched();
        return !this.tieneError();
    };
    return Campo;
}());
exports.Campo = Campo;
