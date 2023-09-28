import { DialogBodyComponent } from './../dialog-body/dialog-body.component';
import { SocioService } from './../SocioService/socioService.service';
import { AfterViewInit, Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import {MatDialog} from '@angular/material/dialog';


@Component({
  selector: 'app-administracion',
  templateUrl: './administracion.component.html'
})
export class AdministracionComponent implements OnInit, AfterViewInit {
  socios: any[] = []
  @ViewChild(DialogBodyComponent) dialogBodyComponent!: DialogBodyComponent;
  constructor(private matDialog: MatDialog, private socioService: SocioService) // ESTO ES MALA PRACTICA PERO DA IGUAL EN ESTE PUNTO TODO: DEUDA TECNICA
  { 
   }
  ngAfterViewInit(): void {
    console.log("El dialog body component es:" + this.dialogBodyComponent);
  }
 

  ngOnInit() {
    this.socioService.findAll().subscribe((socios: any) => {
      this.socios = socios;
      console.log(this.socios)
    })
  }

  openDialog() : void {
     // Abre el diálogo y guarda una referencia a MatDialogRef
     // Puedes guardar la referencia en una propiedad de clase si necesitas acceder a ella más tarde
     // this.dialogRef = dialogRef;
    const dialogRef = this.matDialog.open(DialogBodyComponent, { //Aca te abre el html de dialog-body
    })
    dialogRef.afterClosed().subscribe(result => {
      console.log('El diálogo se ha cerrado');
      // Puedes manejar el resultado aquí si es necesario
    });}

    editarSocio(id :String):void {
      const dialogRef = this.matDialog.open(DialogBodyComponent, {}) //TODO: WIP
      this.dialogBodyComponent.editarSocio(id);
    }
}
