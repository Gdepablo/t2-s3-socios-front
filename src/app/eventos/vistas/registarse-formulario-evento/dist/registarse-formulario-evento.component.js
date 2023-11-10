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
    function RegistarseFormularioEventoComponent(servicioAPI) {
        this.servicioAPI = servicioAPI;
        this.campos = ['input', 'input1', 'input2', 'input3', 'input4'];
        this.usuario = [
            {
                id: 0,
                nombre: 'Seleccionar'
            }, {
                id: 1,
                nombre: 'alexander'
            }
        ];
        this.formularioRegistro = {
            nombre: '',
            apellido: '',
            email: '',
            organizacion: '',
            invitadoPor: 0 // Puedes asignar el valor correcto según tu lógica
        };
    }
    RegistarseFormularioEventoComponent.prototype.ngOnInit = function () {
        this.getUsuarios();
    };
    RegistarseFormularioEventoComponent.prototype.enviarDatos = function () {
        var _this = this;
        var hayCampoInvalido = this.campos.some(function (id) { return _this.esCampoInvalido(id); });
        if (hayCampoInvalido) {
            console.log('Al menos un campo está vacío. No se pueden enviar los datos.');
        }
        else {
            // Todos los campos están llenos, puedes enviar los datos y hacer el  servicio POST al 
            //backend
            console.log('Todos los campos están llenos. Enviar datos...');
            console.log(this.formularioRegistro);
        }
    };
    RegistarseFormularioEventoComponent.prototype.esCampoInvalido = function (id) {
        var valorInput = document.getElementById(id).value;
        return valorInput.trim() === '';
    };
    RegistarseFormularioEventoComponent.prototype.getUsuarios = function () {
        var _this = this;
        this.servicioAPI.getUsuarios().subscribe(function (data) {
            // Manejar los datos obtenidos del servicio aquí
            data = _this.usuario;
            console.log('Listado de usuarios básico:', data);
        }, function (error) {
            console.error('Error al obtener el listado de usuarios básico:', error);
        });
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
