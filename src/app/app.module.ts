import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NavbarModule } from './navbar/navbar.module';
<<<<<<< HEAD
import { SidebarComponent } from './sidebar/sidebar.component';

@NgModule({
  declarations: [
    AppComponent,
    SidebarComponent
  ],
=======
import { AdministracionModuleModule } from './administracion/administracion.module';

@NgModule({
  declarations: [	
    AppComponent
   ],
>>>>>>> 4f9cc3f45a979c7cdb6dfaad743fd33ba6749995
  imports: [
    BrowserModule,
    AppRoutingModule,
    NavbarModule,
    AdministracionModuleModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
