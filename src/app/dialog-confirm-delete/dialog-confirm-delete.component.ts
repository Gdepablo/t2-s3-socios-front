import { Component } from '@angular/core';
import { MatDialogRef, MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-dialog-confirm-delete',
  templateUrl: './dialog-confirm-delete.component.html',
  styleUrls: ['./dialog-confirm-delete.component.css']
})
export class DialogConfirmDeleteComponent {
    constructor(private dialogRef: MatDialog) {
    }
  onCancelClick(): void {
    this.dialogRef.open(DialogConfirmDeleteComponent, {});
    // close dialog, return false
    
  }

  onDeleteClick(): void {
    let dialogRef = this.dialogRef.open(DialogConfirmDeleteComponent, {}); //Ejemplo de como abrir y cerrar. TODO
    dialogRef.close(DialogConfirmDeleteComponent)
    // close dialog, return true
    
  }


}
