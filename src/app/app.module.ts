import { NgModule } from "@angular/core";
import { BrowserModule } from "@angular/platform-browser";
//Rutas
import { RouterOutlet } from "@angular/router";
import { AppRoutingModule } from "./app-routing.module";
//Componentes para utilizarse
import { AppComponent } from "./app.component";
import { NavbarModule } from "./navbar/navbar.module";
import { SidebarModule } from "./sidebar/sidebar.module";
import { AdministracionModuleModule } from "./administracion/administracion.module";
import { PageNotFoundComponent } from "./page-not-found-component/page-not-found-component.component";
import { dialogConfirmDeleteModuleModule } from "./dialog-confirm-delete/dialog-confirm-delete.module";
import { VerSocioComponent } from "./ver-socio/ver-socio.component";
import { DepartamentoComponent } from "./departamento/departamento.component";
import { CardDepartamentoInternoComponent } from './departamento/card-departamento-interno/card-departamento-interno.component';
import { TablaDepartamentosComponent } from './departamento/tabla-departamentos/tabla-departamentos.component';


@NgModule({
  declarations: [AppComponent, PageNotFoundComponent,DepartamentoComponent, CardDepartamentoInternoComponent, TablaDepartamentosComponent],
  imports: [
    BrowserModule,
    AppRoutingModule,//Rutas del componente
    NavbarModule,
    AdministracionModuleModule,
    SidebarModule,
    RouterOutlet,
    dialogConfirmDeleteModuleModule,
  ],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
