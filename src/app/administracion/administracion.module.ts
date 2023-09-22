import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdministracionComponent } from './administracion.component';
import { FormsModule }   from '@angular/forms';
import { formComponent } from './formComponent.component';



@NgModule({
  declarations: [AdministracionComponent, formComponent],
  imports: [
    CommonModule,
    FormsModule
  ],
  exports: [AdministracionComponent, FormsModule]
})
export class AdministracionModuleModule { }
