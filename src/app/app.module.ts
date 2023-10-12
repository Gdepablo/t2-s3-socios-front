import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NavbarModule } from './navbar/navbar.module';
import { SidebarModule } from './sidebar/sidebar.module';
import { AdministracionModuleModule } from './administracion/administracion.module';
import { PageNotFoundComponent } from './page-not-found-component/page-not-found-component.component';
import { RouterOutlet } from '@angular/router';
import { dialogConfirmDeleteModuleModule } from './dialog-confirm-delete/dialog-confirm-delete.module';
import { NgxPaginationModule } from 'ngx-pagination';
import { VerSocioComponent } from './ver-socio/ver-socio.component';

// https://github.com/michaelbromley/ngx-pagination/issues/114#issuecomment-295685488

@NgModule({
  declarations: [
    AppComponent,
    PageNotFoundComponent,
    VerSocioComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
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
