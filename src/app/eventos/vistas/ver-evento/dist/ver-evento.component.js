"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.VerEventoComponent = void 0;
var core_1 = require("@angular/core");
var VerEventoComponent = /** @class */ (function () {
    function VerEventoComponent(route, api) {
        this.route = route;
        this.api = api;
        this.opcionesParticipantes = [{ nombre: "sdsad", empresa: "dadsas", email: "alex@gmail.com", estado: "aceptado" }, { nombre: "alex", empresa: "dota", email: "alexdota@gmail.com", estado: "rechazado" }, { nombre: "alex", empresa: "dota", email: "alexdota@gmail.com", estado: "pendiente" }];
        this.parametro = "";
        this.evento = {
            nombre: 'prueba',
            fechaInicio: '',
            organizador: '',
            fechaFinalizacion: '',
            modalidad: '',
            hora: '',
            descripcion: '',
            participantes: []
        };
    }
    VerEventoComponent.prototype.ngOnInit = function () {
        this.obtenerId();
    };
    VerEventoComponent.prototype.getEvento = function (id) {
        var _this = this;
        this.api.getEvento(id, function (response) {
            // Manejar la respuesta exitosa aquí
            console.log('Evento obtenido:', response);
            _this.evento = response;
        }, function (error) {
            // Manejar errores aquí
            console.error('Error al obtener el evento:', error);
        });
    };
    VerEventoComponent.prototype.listarParticipante = function () {
        return this.opcionesParticipantes;
    };
    VerEventoComponent.prototype.eliminarParticipante = function (id) {
        this.opcionesParticipantes = this.opcionesParticipantes.filter(function (usuario) { return usuario.nombre !== id; });
        console.log("Se elimino el usuario: ", id);
    };
    VerEventoComponent.prototype.obtenerId = function () {
        var _this = this;
        this.route.paramMap.subscribe(function (params) {
            var id = params.get('id');
            _this.parametro = id ? id : ""; // 'id' es el nombre del parámetro definido en la ruta
            console.log("Parametro: ", _this.parametro);
        });
        //se llama al proximo - llamar evento por su ID
        this.getEvento(parseInt(this.parametro));
    };
    VerEventoComponent.prototype.getClasePorEstado = function (estado) {
        if (estado === 'aceptado') {
            return 'estado-aceptado';
        }
        else if (estado === 'pendiente') {
            return 'estado-pendiente';
        }
        else {
            return 'estado-rechazado';
        }
    };
    VerEventoComponent = __decorate([
        core_1.Component({
            selector: 'app-ver-evento',
            templateUrl: './ver-evento.component.html',
            styleUrls: ['./ver-evento.component.css']
        })
    ], VerEventoComponent);
    return VerEventoComponent;
}());
exports.VerEventoComponent = VerEventoComponent;
