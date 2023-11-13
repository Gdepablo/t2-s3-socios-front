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
    function RegistarseFormularioEventoComponent(servicioAPI, route) {
        this.servicioAPI = servicioAPI;
        this.route = route;
        this.campos = ['input', 'input1', 'input2', 'input3', 'input4'];
        //para capturar el id de la ruta donde estamos y pedir con un get el evento segun id
        this.parametro = "";
        this.usuariosObtenidos = [];
        this.formularioRegistro = {
            nombre: '',
            apellido: '',
            email: '',
            organizacion: '',
            invitadoPor: 0 // Puedes asignar el valor correcto según tu lógica
        };
        this.evento = {
            id: 1,
            flyer: "string",
            nombre: "string",
            fechaHoraInicio: "string",
            urlInvitacion: "",
            departamento: "string",
            ubicacion: "string",
            estado: "string"
        };
        this.obtenerId();
    }
    RegistarseFormularioEventoComponent.prototype.ngOnInit = function () {
        this.getUsuarios();
    };
    RegistarseFormularioEventoComponent.prototype.obtenerId = function () {
        var _this = this;
        this.route.paramMap.subscribe(function (params) {
            var id = params.get('id');
            _this.parametro = id ? id : ""; // 'id' es el nombre del parámetro definido en la ruta
            console.log("Parametro: ", _this.parametro);
            _this.obtenerEventoPorCodigo(_this.parametro);
        });
        //se llama al proximo - llamar evento por su ID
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
            this.servicioAPI.postRegistro(this.formularioRegistro, this.evento.id, function (response) {
                // Manejar la respuesta exitosa aquí
                console.log('Registro exitoso:', response);
            }, function (error) {
                // Manejar el error aquí
                console.error('Error al registrar participante:', error);
            });
        }
    };
    RegistarseFormularioEventoComponent.prototype.esCampoInvalido = function (id) {
        var valorInput = document.getElementById(id).value;
        return valorInput.trim() === '';
    };
    RegistarseFormularioEventoComponent.prototype.getUsuarios = function () {
        var _this = this;
        this.servicioAPI.getUsuarios(function (data) {
            // Manejar los datos obtenidos del servicio aquí
            console.log('Usuarios obtenidos:', data);
            _this.usuariosObtenidos = data;
        }, function (error) {
            // Manejar el error aquí si es necesario
            console.error('Error al obtener usuarios:', error);
        });
    };
    RegistarseFormularioEventoComponent.prototype.obtenerEventoPorCodigo = function (codigo) {
        var _this = this;
        this.servicioAPI.getEventoPorCodigo(codigo, function (data) {
            // Manejar los datos obtenidos del servicio aquí
            console.log('Evento obtenido:', data);
            _this.evento = data;
        }, function (error) {
            // Manejar el error aquí si es necesario
            console.error('Error al obtener el evento por código:', error);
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
