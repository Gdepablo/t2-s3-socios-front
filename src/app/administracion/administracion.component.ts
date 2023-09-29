import { timer } from 'rxjs';
import { DialogBodyComponent } from './../dialog-body/dialog-body.component';
import { SocioService } from './../SocioService/socioService.service';
import { AfterViewInit, Component,OnInit,ViewChild} from '@angular/core';
import {MatDialog} from '@angular/material/dialog';


@Component({
  selector: 'app-administracion',
  templateUrl: './administracion.component.html'
})
export class AdministracionComponent implements OnInit, AfterViewInit {
  socios: any[] = []
  @ViewChild(DialogBodyComponent) dialogBodyComponent!: DialogBodyComponent; //Esta llegando como undefined

  constructor(private matDialog: MatDialog, private socioService: SocioService)
  { 
   }
  ngAfterViewInit(): void {
    console.log("El dialog body component es:" + this.dialogBodyComponent);
  }
 

  ngOnInit() {
    this.socioService.findAll().subscribe((socios: any) => {
      this.socios = socios;
    })
  }

  openDialog() : void {
     // Abre el diálogo y guarda una referencia a MatDialogRef
     // Puedes guardar la referencia en una propiedad de clase si necesitas acceder a ella más tarde
     // this.dialogRef = dialogRef;
    const dialogRef = this.matDialog.open(DialogBodyComponent, { //Aca te abre el html de dialog-body
    })
    dialogRef.afterClosed().subscribe(() => {
      console.log('El diálogo se ha cerrado');
      // Puedes manejar el resultado aquí si es necesario
    });}

    editarSocio(id: string): void {
      this.socioService.updateUser(id).subscribe(

      ); //Rellenar con el form data despues
      //this.dialogBodyComponent.get(0).editarSocio(id);
    }

    borrarSocio(id: String):void {
      this.socioService.deleteSocio(id).subscribe();
    }
}
