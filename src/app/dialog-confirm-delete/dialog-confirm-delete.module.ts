import { NgModule } from '@angular/core';
import { DialogConfirmDeleteComponent } from './dialog-confirm-delete.component';
import { MatIconModule } from '@angular/material/icon';
import { DialogModule } from '@angular/cdk/dialog';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';

@NgModule({
  declarations: [DialogConfirmDeleteComponent],
  imports: [
    MatIconModule,
    MatDialogModule,
    DialogModule,
    MatDialogModule,
  ],
  exports: [DialogConfirmDeleteComponent, MatDialogModule],
})
export class dialogConfirmDeleteModuleModule {}
