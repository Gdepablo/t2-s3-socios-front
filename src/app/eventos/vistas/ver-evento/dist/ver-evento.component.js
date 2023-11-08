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
        // Inicialización del objeto evento
        this.evento = {
            id: 1,
            fechaCreacion: '2023-11-07T13:36:27.0376928',
            fechaBaja: null,
            flyer: 'url imagen',
            nombre: 'Encuentro Anual de emprendedores',
            descripcion: 'Descripcion de evento',
            fecha: {
                inicio: '2023-11-11T15:00:00',
                fin: '2023-03-12T17:00:00'
            },
            tipo: 'HIBRIDO',
            urlInvitacion: 'link',
            urlEncuentro: 'meet.google.com/abc-def-ghi',
            participantes: [{ nombre: "alex",
                    empresa: "dota",
                    email: "alexdota@gmail.com",
                    estado: "aceptado" }, { nombre: "alex",
                    empresa: "dota",
                    email: "alexdota@gmail.com",
                    estado: "aceptado" }, { nombre: "alex",
                    empresa: "cavana",
                    email: "alexcavana@gmail.com",
                    estado: "rechazado" }, { nombre: "alex",
                    empresa: "romero",
                    email: "alexromero@gmail.com",
                    estado: "pendiente" }],
            depto: {
                id: 2,
                fechaCreacion: '2023-11-07T13:36:21.276279',
                fechaBaja: null,
                icono: 'icono',
                nombreDeDepartamento: 'Departamento micro prueba',
                descripcion: 'Un departamento micro',
                autoridades: [
                    {
                        id: 2,
                        fechaCreacion: '2023-11-07T13:36:21.260544',
                        fechaBaja: null,
                        rol: {
                            id: 2,
                            fechaCreacion: '2023-11-07T13:36:21.073052',
                            fechaBaja: null,
                            rol: 'Presidente'
                        },
                        usuario: {
                            id: 2,
                            fechaCreacion: '2023-11-07T13:36:20.948048',
                            fechaBaja: null,
                            nickName: 'usuario2',
                            nombre: 'Alejandro',
                            apellido: 'Bestani',
                            tipoDeUsuario: {
                                id: 3,
                                fechaCreacion: '2023-11-07T13:36:20.885544',
                                fechaBaja: null,
                                nombreTipoUsuario: 'PLENARIO'
                            },
                            nombreCompleto: 'Alejandro Bestani'
                        }
                    },
                ],
                usuariosAsociados: []
            },
            estado: {
                id: 1,
                fechaCreacion: '2023-11-07T13:36:27.0236851',
                fechaBaja: null,
                nombre: 'SIN COMENZAR'
            },
            ubicacion: {
                id: 1,
                fechaCreacion: '2023-11-07T13:36:27.0236851',
                fechaBaja: null,
                calle: 'Una calle',
                altura: 123,
                codigoPostal: 157,
                piso: 1,
                provincia: 'Buenos Aires',
                localidad: 'Mar del Plata'
            }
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
