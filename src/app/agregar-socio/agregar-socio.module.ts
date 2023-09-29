import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AgregarSocioComponent } from './agregar-socio.component';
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

const modules = [
  CommonModule,
  FormsModule,
  BrowserModule,
  BrowserAnimationsModule,
  MatButtonModule,
  MatIconModule,
  MatFormFieldModule,
  MatInputModule,
  MatSelectModule,
  MatOptionModule,
  HttpClientModule,
  ReactiveFormsModule,
  RouterLink,
];

@NgModule({
  declarations: [AgregarSocioComponent],
  imports: [...modules],
  exports: [AgregarSocioComponent, ...modules],
})
export class AgregarSocioModule {}
