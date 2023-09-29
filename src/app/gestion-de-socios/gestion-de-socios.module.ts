import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GestionDeSociosComponent } from './gestion-de-socios.component';
import { AgregarSocioComponent } from '../agregar-socio/agregar-socio.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatOptionModule } from '@angular/material/core';
import { HttpClientModule } from '@angular/common/http';
import { RouterLink } from '@angular/router';
import { BrowserModule } from '@angular/platform-browser';

// import { MatDialogModule } from '@angular/material/dialog';
// import { DialogModule } from '@angular/cdk/dialog';
// import { DialogBodyComponent } from '../dialog-body/dialog-body.component';

const modules = [
  // CommonModule,
  // FormsModule,
  // BrowserModule,
  // BrowserAnimationsModule,
  // MatButtonModule,
  // MatIconModule,
  // MatFormFieldModule,
  // MatInputModule,
  // MatSelectModule,
  // MatOptionModule,
  // HttpClientModule,
  // ReactiveFormsModule,
  RouterLink,
];

@NgModule({
  declarations: [GestionDeSociosComponent, AgregarSocioComponent],
  imports: [...modules],
  exports: [GestionDeSociosComponent, AgregarSocioComponent, ...modules],
})
export class GestionDeSociosModule {}
