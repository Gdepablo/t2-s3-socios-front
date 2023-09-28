import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NavbarModule } from './navbar/navbar.module';
import { SidebarModule } from './sidebar/sidebar.module';
import { AdministracionModuleModule } from './administracion/administracion.module';
import { AgregarSocioComponent } from './agregar-socio/agregar-socio.component';
import { PageNotFoundComponent } from './page-not-found-component/page-not-found-component.component';
import { GestionDeSociosComponent } from './gestion-de-socios/gestion-de-socios.component';

@NgModule({
  declarations: [
    AppComponent,
    PageNotFoundComponent,
    AgregarSocioComponent,
    GestionDeSociosComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    NavbarModule,
    AdministracionModuleModule,
    SidebarModule,
  ],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
