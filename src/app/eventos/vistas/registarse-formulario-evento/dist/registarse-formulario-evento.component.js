"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.RegistarseFormularioEventoComponent = void 0;
var core_1 = require("@angular/core");
var RegistarseFormularioEventoComponent = /** @class */ (function () {
    function RegistarseFormularioEventoComponent() {
        this.inputValue = '';
        this.validarCampo();
    }
    RegistarseFormularioEventoComponent.prototype.validarCampo = function () {
        var buttons = document.querySelectorAll('.btnInscripcion');
        var input = document.getElementById("input");
        var puntito = document.getElementById("validacion");
        // Esta función se encarga de la validación si es necesario.
        // No es necesario actualizar "isInvalid" en este caso.
    };
    RegistarseFormularioEventoComponent = __decorate([
        core_1.Component({
            selector: 'app-registarse-formulario-evento',
            templateUrl: './registarse-formulario-evento.component.html',
            styleUrls: ['./registarse-formulario-evento.component.css']
        })
    ], RegistarseFormularioEventoComponent);
    return RegistarseFormularioEventoComponent;
}());
exports.RegistarseFormularioEventoComponent = RegistarseFormularioEventoComponent;
