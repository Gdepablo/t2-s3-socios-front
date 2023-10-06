import { NgModule } from '@angular/core';
import { RouterModule,RouterOutlet, Routes } from '@angular/router';

// Import routed components

import { PageNotFoundComponent } from './page-not-found-component/page-not-found-component.component';
import { AdministracionComponent } from './administracion/administracion.component';
import { DialogBodyComponent } from './dialog-body/dialog-body.component';

const routes: Routes = [
  { path: '', redirectTo: '/gestion-de-socios', pathMatch: 'full' }, // Redirecciona a la ruta /gestion-de-socios
  {
    path: 'gestion-de-socios',
    children: [
      { path: '', component: AdministracionComponent }, // Redirecciona a la ruta /gestion-de-socios/agregar-socio
      {
        path: 'agregar-socio', /*TODO: Fixear sacar el modal */
        component: DialogBodyComponent,
      }, // Formulario para agregar un socio
      {
        path: 'editar-socio', /*TODO: Fixear sacar el modal */
        component: DialogBodyComponent,
      }, // Formulario para agregar un socio
      {
        path: 'ver-socio', /*TODO: Fixear sacar el modal */
        component: DialogBodyComponent,
      }, // Formulario para agregar un socio
    ],
  }, // Gestión de socios
  { path: '**', component: PageNotFoundComponent }, // Redirecciona a la ruta /gestion-de-socios
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule, RouterOutlet],
})
export class AppRoutingModule {}
