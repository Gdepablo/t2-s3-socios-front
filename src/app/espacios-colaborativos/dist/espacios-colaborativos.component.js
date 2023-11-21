"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.EspaciosColaborativosComponent = void 0;
var core_1 = require("@angular/core");
var EspaciosColaborativosComponent = /** @class */ (function () {
    function EspaciosColaborativosComponent() {
        this.foods = [
            { value: 'steak-0', viewValue: 'Steak' },
            { value: 'pizza-1', viewValue: 'Pizza' },
            { value: 'tacos-2', viewValue: 'Tacos' },
        ];
        this.mostrarModal = false;
        this.opcionesTipoReserva = ['ACEPTADO', 'PENDIENTE', 'RECHAZADO'];
        this.opcionesDepartamentos = [];
        this.opcionesEstados = [];
        this.loadding = true;
        this.infoCargada = false;
        this.reservasCopal = [
            { nroReserva: 1, espacioSala: 'Sala 3', fechaCompleta: 'Viernes, 30 de Noviembre 2023', hora: '13:00-14:00', personaCargo: 'Juan Perez', estado: 'aceptado' },
            { nroReserva: 2, espacioSala: 'Sala 1', fechaCompleta: 'Martes, 5 de Diciembre 2023', hora: '10:30-11:30', personaCargo: 'María Rodríguez', estado: 'pendiente' },
            { nroReserva: 3, espacioSala: 'Sala 2', fechaCompleta: 'Lunes, 10 de Diciembre 2023', hora: '15:00-16:00', personaCargo: 'Pedro Gómez', estado: 'rechazado' },
            { nroReserva: 4, espacioSala: 'Sala 4', fechaCompleta: 'Miércoles, 15 de Diciembre 2023', hora: '09:00-10:00', personaCargo: 'Laura Fernández', estado: 'aceptado' },
            { nroReserva: 5, espacioSala: 'Sala 1', fechaCompleta: 'Jueves, 20 de Diciembre 2023', hora: '14:30-15:30', personaCargo: 'Carlos Martínez', estado: 'pendiente' },
            { nroReserva: 6, espacioSala: 'Sala 3', fechaCompleta: 'Viernes, 25 de Diciembre 2023', hora: '11:00-12:00', personaCargo: 'Ana Ruiz', estado: 'aceptado' },
            { nroReserva: 6, espacioSala: 'Sala 3', fechaCompleta: 'Viernes, 25 de Diciembre 2023', hora: '11:00-12:00', personaCargo: 'Ana Ruiz', estado: 'aceptado' },
            { nroReserva: 6, espacioSala: 'Sala 3', fechaCompleta: 'Viernes, 25 de Diciembre 2023', hora: '11:00-12:00', personaCargo: 'Ana Ruiz', estado: 'aceptado' },
            { nroReserva: 1, espacioSala: 'Sala 3', fechaCompleta: 'Viernes, 30 de Noviembre 2023', hora: '13:00-14:00', personaCargo: 'Juan Perez', estado: 'aceptado' },
            { nroReserva: 2, espacioSala: 'Sala 1', fechaCompleta: 'Martes, 5 de Diciembre 2023', hora: '10:30-11:30', personaCargo: 'María Rodríguez', estado: 'pendiente' },
            { nroReserva: 3, espacioSala: 'Sala 2', fechaCompleta: 'Lunes, 10 de Diciembre 2023', hora: '15:00-16:00', personaCargo: 'Pedro Gómez', estado: 'rechazado' },
            { nroReserva: 4, espacioSala: 'Sala 4', fechaCompleta: 'Miércoles, 15 de Diciembre 2023', hora: '09:00-10:00', personaCargo: 'Laura Fernández', estado: 'aceptado' },
            { nroReserva: 5, espacioSala: 'Sala 1', fechaCompleta: 'Jueves, 20 de Diciembre 2023', hora: '14:30-15:30', personaCargo: 'Carlos Martínez', estado: 'pendiente' },
            { nroReserva: 6, espacioSala: 'Sala 3', fechaCompleta: 'Viernes, 25 de Diciembre 2023', hora: '11:00-12:00', personaCargo: 'Ana Ruiz', estado: 'aceptado' },
            { nroReserva: 6, espacioSala: 'Sala 3', fechaCompleta: 'Viernes, 25 de Diciembre 2023', hora: '11:00-12:00', personaCargo: 'Ana Ruiz', estado: 'aceptado' },
            { nroReserva: 6, espacioSala: 'Sala 3', fechaCompleta: 'Viernes, 25 de Diciembre 2023', hora: '11:00-12:00', personaCargo: 'Ana Ruiz', estado: 'aceptado' }
        ];
        console.log("reservas cantidad: ", this.reservasCopal.length);
        this.loadding = true;
        this.infoCargada = false;
        this.seAplicoFiltro = false;
        this.selectDepartamento = 0;
        this.selectEstado = 0;
        this.selectModalidad = 'Por Modalidad';
        this.inputNombre = '';
        this.totalPaginas = 0;
        this.paginaActual = 0;
    }
    EspaciosColaborativosComponent.prototype.redireccionar = function (url) {
        window.location.href = url;
    };
    EspaciosColaborativosComponent.prototype.hayEventos = function () {
        console.log(this.reservasCopal.length);
        return this.reservasCopal.length !== 0;
    };
    EspaciosColaborativosComponent.prototype.abrirModal = function () {
        this.mostrarModal = true;
        console.log("Modal abierto");
    };
    EspaciosColaborativosComponent.prototype.cerrarModal = function () {
        this.mostrarModal = false;
        console.log("Modal cerrado");
    };
    EspaciosColaborativosComponent.prototype.abrirModalEdit = function () {
        this.mostrarModal = true;
        console.log("Modal abierto");
    };
    EspaciosColaborativosComponent.prototype.cerrarModalEdit = function () {
        this.mostrarModal = false;
        console.log("Modal cerrado");
    };
    EspaciosColaborativosComponent = __decorate([
        core_1.Component({
            selector: 'app-espacios-colaborativos',
            templateUrl: './espacios-colaborativos.component.html',
            styleUrls: ['./espacios-colaborativos.component.css']
        })
    ], EspaciosColaborativosComponent);
    return EspaciosColaborativosComponent;
}());
exports.EspaciosColaborativosComponent = EspaciosColaborativosComponent;
