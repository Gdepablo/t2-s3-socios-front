import { SocioService } from "./../SocioService/socioService.service";
import { Component, Inject } from "@angular/core";
import { MatDialog, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { Router } from "@angular/router";

@Component({
  selector: "app-dialog-confirm-delete",
  templateUrl: "./dialog-confirm-delete.component.html",
})
export class DialogConfirmDeleteComponent { /** el MatDialog es un modal. */
  constructor(
    private dialogRef: MatDialog,
    private router: Router,
    private socioService: SocioService,
    @Inject(MAT_DIALOG_DATA) private data: any, /** Acá recibe la data ADENTRO del modal, porque sí, le podés pasar data
     adentro del modal*/
  ) {}

  onDeleteClick(): void {
    let id = this.data;
    this.socioService.deleteSocio(id).subscribe();
    this.dialogRef.closeAll(); //Ojo que esto cierra TODOS los modals. Si hay más de uno abierto, los cierra a todos.
    this.router.navigate(["/gestion-de-socios"]); // El router de angular
    location.reload(); //Recarga la página
  }
}
