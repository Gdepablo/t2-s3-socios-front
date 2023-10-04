import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// Import routed components
import { GestionDeSociosComponent } from './gestion-de-socios/gestion-de-socios.component';
import { AgregarSocioComponent } from './agregar-socio/agregar-socio.component';
import { PageNotFoundComponent } from './page-not-found-component/page-not-found-component.component';
import { AdministracionComponent } from './administracion/administracion.component';

const routes: Routes = [
  { path: '', redirectTo: '/gestion-de-socios', pathMatch: 'full' }, // Redirecciona a la ruta /gestion-de-socios
  {
    path: 'gestion-de-socios',
    component: GestionDeSociosComponent,
    children: [
      { path: '', component: AdministracionComponent }, // Redirecciona a la ruta /gestion-de-socios/agregar-socio
      {
        path: 'agregar-socio',
        component: AgregarSocioComponent,
      }, // Formulario para agregar un socio
    ],
  }, // Gestión de socios
  { path: '**', component: PageNotFoundComponent }, // Redirecciona a la ruta /gestion-de-socios
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
