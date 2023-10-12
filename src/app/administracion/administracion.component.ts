import { HostListener, Input, OnDestroy } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { SocioService } from './../SocioService/socioService.service';
import { Component,OnInit} from '@angular/core';
import { environment } from 'src/environments/environment.development';
import { Router } from '@angular/router';
import { MatDialog} from '@angular/material/dialog';
import { DialogConfirmDeleteComponent } from '../dialog-confirm-delete/dialog-confirm-delete.component';
import { catchError, tap, of, forkJoin, pipe } from 'rxjs';
import {concatMap, debounceTime, distinctUntilChanged, switchMap} from 'rxjs/operators'


@Component({
  selector: "app-administracion",
  templateUrl: "./administracion.component.html",
})
export class AdministracionComponent implements OnInit, OnDestroy {
  searchForm: any;
  cantElementosPorPagina: number = 1; //Default. Puede cambiarse si se quiere para mostrar más o menos elementos por página.
  paginaActual: number = 0;
  sociosTotales: number = 0;
  socios: any[] = [];
  usuarioAEditar: any;
  formData: any;
  editMode: boolean;
  constructor(
    private socioService: SocioService,
    private http: HttpClient,
    private router: Router,
    private matDialog: MatDialog,
  ) {
    this.socioService.searchTextChanged.subscribe((data: any) => {
      this.searchForm = data
    });
    
     /*pipe (this.searchForm.get('search').valueChanges.subscribe((value:any) => {
        this.socios = value?.socios}));

   let v: any;
    this.socioService.buscarSegun(this.paginaActual, this.cantElementosPorPagina, v, '').pipe(
      debounceTime(1000),
      distinctUntilChanged(),
      switchMap((result: any) => result)
    ).subscribe((data) => /*this.socios = data?. console.log(data)*/

        
    /*pipe (debounceTime(1000),
        distinctUntilChanged(),
        switchMap((v: any) => this.socioService.buscarSegun(this.paginaActual, this.cantElementosPorPagina,v, '')).subscribe( (v) => this.socios = v?.socios)
      )*/
    this.editMode = false;
  }

  /*
  pipe(
  debounceTime(1000),
  distinctUntilChanged(),
  switchMap((v: any) => this.socioService.buscarSegun(this.paginaActual, this.cantElementosPorPagina, v, ''))
).subscribe((v) => this.socios = v?.socios);

Make sure to call subscribe on the result of the observable returned by the switchMap operator. This should resolve the error.
  */

  ngOnInit() {

    this.socioService.getSociosPorPagina(this.paginaActual, this.cantElementosPorPagina).subscribe((socios: any) => {
      this.socios = socios.content
      this.socioService.findAll().subscribe((socios: any) => 
      { this.sociosTotales = socios.content.length}) //Socios totales de la DB.
        
    })

    this.socioService.prueba.subscribe((data: any) => {
      this.formData = data
    })
    
    
  }

  ngOnDestroy(): void {
    //this.socioService.prueba.unsubscribe(); No entiendo por qué rompe si me desuscribo.
    this.socios = [];
  }

  agregarSocio(): void {
    this.router.navigate(["/gestion-de-socios/agregar-socio"]);
  }

  updateUser(id: String): void {
    this.router.navigate(["/gestion-de-socios/editar-socio"]); //FUNCIONA! Falta editar la funcion patchearFormulario
    this.socioService.getUserById(id).subscribe((usuario: any) => {
      this.usuarioAEditar = usuario;
      this.socioService.patchearFormulario(this.formData, this.usuarioAEditar);
    });
  }

  borrarSocio(id: String): void {
    this.matDialog.open(DialogConfirmDeleteComponent, { data: id });
  }

  verSocio(id: String) {
    this.router.navigate(["/gestion-de-socios/ver-socio"]);
    this.socioService.getUserById(id).subscribe((item: any) => {
      this.usuarioAEditar = item; //Guardo el item que me devuelve el servicio en editdata
      this.socioService.patchearFormulario(this.formData, this.usuarioAEditar);
    });
  }

  public insertarUsuarioDePrueba(): void {
    //El concatMap con el pipe es para que ejecute secuencialmente los métodos HTTP. Si no, se ejecutan todos al mismo tiempo. Luego el tap es para recargar la página si tuvo
    // éxito la solicitud. El catchError es para manejar el error.

    // Verificar si los tipos de usuario, socio y área ya existen en la base de datos
    const verificaciones = forkJoin([
      this.http.get(`${environment.apiUrl}/area`),
      this.http.get(`${environment.apiUrl}/tipoDeSocio`),
      this.http.get(`${environment.apiUrl}/tipoDeUsuario`),
    ]);

    verificaciones.subscribe(([area, tipoSocio, tipoUsuario]) => {
      if (
        (area as Array<any>).length &&
        (tipoSocio as Array<any>).length &&
        (tipoUsuario as Array<any>).length
      ) {
        //Los casteo a array porque se devuelve un array vacio si no hay datos
        // Los tipos de usuario, socio y área existen en la base de datos, no es necesario hacer las solicitudes POST
        console.log(
          "Los tipos de usuario, socio y área ya existen en la base de datos. Solo se insertará el socio",
        );
        this.http
          .post(`${environment.apiUrl}/socios`, {
            usuario: {
              nombre: "CapusottoOfici33342al22343",
              contrasenia: "123456789",
              tipoDeUsuarioId: 1,
            },
            ubicacion: {
              calle: 25,
              altura: 32,
              piso: 10,
              codigoPostal: 3030,
              idProvincia: 6,
              nombreProvincia: "BUENOS AIRES",
            },
            contacto: {
              numeroTelefono: ["1513213", "565465123"],
              mail: "uanchope@gmail.com",
            },
            nombreDeEmpresa: "ElMessias2", //Siglas
            razonSocial: "Un nombre random", //Nombre completo
            cuit: 23941305679,
            tipoDeSocioId: 1,
            urlSocio: "https://www.google.com/",
            areaId: 1,
            urlLogo: "imgref",
          })
          .pipe(
            catchError((error) => {
              console.error("Error al insertar el socio:", error);
              return of(null); // Continuar con otras acciones
            }),
          )
          .subscribe(() => {
            console.log("Socio insertado con éxito.");
            // Continuar con otras acciones
          });
      } else {
        // Al menos uno de los tipos de usuario, socio o área no existe en la base de datos, es necesario hacer las solicitudes POST
        console.log(
          "Al menos uno de los tipos de usuario, socio o área no existe en la base de datos. Se insertarán los tres tipos y el socio",
        );
        forkJoin([
          this.http.post(`${environment.apiUrl}/tipoDeUsuario`, {
            nombreTipoDeUsuario: "ADMINISTRADOR",
          }),
          this.http.post(`${environment.apiUrl}/tipoDeSocio`, {
            nombreTipoSocio: "PLENARIO",
          }),
          this.http.post(`${environment.apiUrl}/area`, {
            nombreArea: "EMPRESAS",
          }),
        ])
          .pipe(
            concatMap(() => {
              return this.http.post(`${environment.apiUrl}/socios`, {
                usuario: {
                  nombre: "CapusottoOficial2432522335353",
                  contrasenia: "123456789",
                  tipoDeUsuarioId: 1,
                },
                ubicacion: {
                  calle: 25,
                  altura: 32,
                  piso: 10,
                  codigoPostal: 3030,
                  idProvincia: 6,
                  nombreProvincia: "BUENOS AIRES",
                },
                contacto: {
                  numeroTelefono: ["1513213", "565465123"],
                  mail: "uanchope@gmail.com",
                },
                nombreDeEmpresa: "ElMessias3", //Siglas
                razonSocial: "Un nombre random", //Nombre completo
                cuit: 253540,
                tipoDeSocioId: 1,
                urlSocio: "https://www.google.com/",
                areaId: 1,
                urlLogo: "imgref",
              });
            }),
            catchError((error) => {
              console.error("Error al insertar el socio:", error);
              return of(null); // Continuar con otras acciones
            }),
          )
          .subscribe(() => {});
      }
    });
  }

  showModal(): void {
    document.getElementById("nuevo-socio-modal")?.classList.remove("hidden");
  }

  /*@HostListener('window:popstate', ['$event'])
  onPopState(event: Event): void {
    // Verifica si se activó el botón de retroceso
    if (event.type === 'popstate') { //WIP
      // Recarga la página al hacer clic en el botón de retroceso
      location.reload();
    }
  }*/

  buscarPagina(numeroPagina: number) {
    //Si queremos hacerlo por paginación, entonces hay que cambiar un poco el código porque hace el get en el onInit.
    this.socioService
      .getSociosPorPagina(numeroPagina, this.cantElementosPorPagina)
      .subscribe((socios: any) => {
        this.socios = socios.content;
        this.paginaActual = numeroPagina;
      });
    //location.reload() Esto hace que el pagination no me funcione
  }

  buscarSocioSegun(nombre: string, area: string) {
    let resultado = false;
    this.socioService
      .buscarSegun(this.paginaActual, this.cantElementosPorPagina, nombre, area)
      .subscribe((elem) => {
        if ((elem as Array<any>).length > 0) {
          resultado = true;
        } else { resultado = false }
      });
    console.log(resultado);
    return resultado;
  }

  cambiarPagina(isNext: boolean) {
    //Funciona, NO SE TOCA. Si se pasa de página (tanto de menos como de mas) lo vuelvo a la pagina 1.
    let cantPaginas = Math.ceil(
      this.sociosTotales / this.cantElementosPorPagina,
    );
    if (isNext) {
      if (this.paginaActual < cantPaginas - 1) {
        this.paginaActual = this.paginaActual + 1;
        this.ngOnInit();
      } else {
        this.paginaActual = 0;
        location.reload();
      }
    } else {
      if (this.paginaActual >= 1) {
        this.paginaActual = this.paginaActual - 1;
        this.ngOnInit();
      } else {
        this.paginaActual = 0;
        location.reload();
      }
    }
  }
}
