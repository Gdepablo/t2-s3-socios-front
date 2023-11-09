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
        //para capturar el id de la ruta donde estamos y pedir con un get el evento segun id
        this.parametro = "";
        // Inicialización del objeto evento
        this.evento = {
            id: 1,
            fechaCreacion: '2023-11-07T13:36:27.0376928',
            fechaBaja: null,
            flyer: 'url imagen',
            nombre: 'Encuentro Anual de emprendedores',
            descripcion: 'En la Feria de Alimentos Saludables, encontrarás una amplia variedad de opciones deliciosas y nutritivas, desde productos orgánicos hasta platos preparados con ingredientes frescos y naturales. Nuestro evento reúne a productores locales, chefs talentosos y amantes de la comida consciente en un ambiente festivo que celebra la sostenibilidad y el cuidado de la salud.o',
            fecha: {
                inicio: '2023-11-11T15:05:00',
                fin: '2023-03-12T17:07:00'
            },
            tipo: 'HIBRIDO',
            urlInvitacion: 'link',
            urlEncuentro: 'meet.google.com/abc-def-ghi',
            participantes: [
                { nombre: "alex",
                    apellido: "aceptado",
                    organizacion: "dota",
                    email: "alexdota@gmail.com" },
                { nombre: "alex",
                    apellido: "aceptado",
                    organizacion: "dota",
                    email: "alexdota@gmail.com" },
                { nombre: "alex",
                    apellido: "rechazado",
                    organizacion: "cavana",
                    email: "alexcavana@gmail.com" },
                { nombre: "alex",
                    apellido: "pendiente",
                    organizacion: "romero",
                    email: "alexromero@gmail.com" }
            ],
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
        this.horaInicio = this.obtenerhora(this.evento.fecha.inicio);
        this.horaFin = this.obtenerhora(this.evento.fecha.fin);
        this.fechaInicio = this.obtenerfecha(this.evento.fecha.inicio);
        this.fechaFin = this.obtenerfecha(this.evento.fecha.fin);
    }
    VerEventoComponent.prototype.ngOnInit = function () {
        this.obtenerId();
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
        return this.evento.participantes;
    };
    VerEventoComponent.prototype.eliminarParticipante = function (id) {
        this.evento.participantes = this.evento.participantes.filter(function (usuario) { return usuario.nombre !== id; });
        console.log("Se elimino el usuario: ", id);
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
    VerEventoComponent.prototype.obtenerhora = function (fecha) {
        var arreglo = [];
        arreglo = fecha.split('T');
        return arreglo[1].slice(0, -3);
    };
    VerEventoComponent.prototype.obtenerfecha = function (fecha) {
        var arreglo = [];
        arreglo = fecha.split('T');
        return arreglo[0];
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
