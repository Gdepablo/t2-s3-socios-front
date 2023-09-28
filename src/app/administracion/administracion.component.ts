import { Component, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { MatDialogModule } from '@angular/material/dialog';
import { MatDialog } from '@angular/material/dialog';
import { DialogBodyComponent } from '../dialog-body/dialog-body.component';

@Component({
  selector: 'app-administracion',
  templateUrl: './administracion.component.html',
})
export class AdministracionComponent implements OnInit {
  formData: any = {};
  constructor(private matDialog: MatDialog) {}

  ngOnInit() {}

  openDialog(): void {
    // Abre el diálogo y guarda una referencia a MatDialogRef
    // Puedes guardar la referencia en una propiedad de clase si necesitas acceder a ella más tarde
    // this.dialogRef = dialogRef;
    const dialogRef = this.matDialog.open(DialogBodyComponent, {});
    dialogRef.afterClosed().subscribe((result) => {
      console.log('El diálogo se ha cerrado');
      // Puedes manejar el resultado aquí si es necesario
    });
  }

  showModal(): void {
    document.getElementById('nuevo-socio-modal')?.classList.remove('hidden');
  }
}
