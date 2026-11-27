import { Component, Input, OnInit, Output, EventEmitter } from '@angular/core';
import { ItodoArr } from '../../model/todo';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../../get-confirm/get-confirm.component';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-todolist',
  templateUrl: './todolist.component.html',
  styleUrls: ['./todolist.component.scss']
})
export class TodolistComponent implements OnInit {

  constructor(private _MatDialog: MatDialog,
    private _MatSnackBar: MatSnackBar
  ) { }

  ngOnInit(): void {
  }

  @Output() ondeletetodo: EventEmitter<string> = new EventEmitter<string>;
  @Output() oneditevent: EventEmitter<ItodoArr> = new EventEmitter<ItodoArr>;
  @Input() todoArr: ItodoArr[] = []

  onedit(todo: ItodoArr) {

    this.oneditevent.emit(todo);


  }

  ondelete(todoid: string) {

    let MatConfigure = new MatDialogConfig();
    MatConfigure.width = '400px';
    //  MatConfigure.height='200px';
    MatConfigure.disableClose = true;
    this._MatDialog.open(GetConfirmComponent, MatConfigure)
      .afterClosed()
      .subscribe(res => {
        // console.log(res)
        if (res) {
          this.ondeletetodo.emit(todoid);
          this._MatSnackBar.open(`TODO WITH ID ${todoid} DELETED SUCCESSFULLY !!`, `close`, {
            horizontalPosition: 'left',
            verticalPosition: 'top',
            duration: 3000
          })
        }
      })

  }

  onclick(todo:ItodoArr){

   todo.iscompleted=!todo.iscompleted  

  }

}
