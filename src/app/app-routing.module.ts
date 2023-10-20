import { NgModule } from "@angular/core";
import { RouterModule, RouterOutlet, Routes } from "@angular/router";

// Import routed components
import { PageNotFoundComponent } from "./page-not-found-component/page-not-found-component.component";
import { AdministracionComponent } from "./administracion/administracion.component";
import { DialogBodyComponent } from "./dialog-body/dialog-body.component";
import { VerSocioComponent } from "./ver-socio/ver-socio.component";
//Departamentos
import {DepartamentoComponent} from './departamento/departamento.component';

const routes: Routes = [
<<<<<<< HEAD
  //Inicio de Gestion de Socios
=======
  //Inicio gestion de Socios
>>>>>>> c89eb5a82fa4175154764c98ba1e4c722a25aabe
  { path: "", redirectTo: "/gestion-de-socios", pathMatch: "full" }, // Redirecciona a la ruta /gestion-de-socios
  {
    path: "gestion-de-socios",
      children: [
        { path: "", component: AdministracionComponent }, // Redirecciona a la ruta /gestion-de-socios/agregar-socio
        { path: "agregar-socio", component: DialogBodyComponent}, // Formulario para agregar un socio
        { path: "editar-socio", component: DialogBodyComponent},// Formulario para editar un socio
        { path: "ver-socio", component: VerSocioComponent},//Dejo esto y después cambialo por VerSocioComponent cuando esté hecho.
      ],
  }, 
<<<<<<< HEAD
  // Fin de Gestión de socios
  //Inicio de Departamentos
=======
  // Fin Gestión de socios
  // Inicio gestion de socios
>>>>>>> c89eb5a82fa4175154764c98ba1e4c722a25aabe
  {path:"departamentos", component:DepartamentoComponent},
  // Fin gestion de socios
  { path: "**", component: PageNotFoundComponent }, // Not found
];
  //Fin de Departamentos
@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule, RouterOutlet],
})
export class AppRoutingModule {}
