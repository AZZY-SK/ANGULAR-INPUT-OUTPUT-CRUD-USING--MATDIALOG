import { Component, OnInit, EventEmitter, Output, Input, OnChanges, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

import { ItodoArr } from '../../model/todo';
import { UuidService } from '../../services/uuid.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-todoform',
  templateUrl: './todoform.component.html',
  styleUrls: ['./todoform.component.scss']
})
export class TodoformComponent implements OnInit, OnChanges {

  @ViewChild('todoform') todoform!: NgForm;
  @Input() getEditObj!: ItodoArr;
  isineditmode: boolean = false;

  constructor(private _UuidService: UuidService,
    private _MatSnackBar: MatSnackBar,

  ) { }

  ngOnInit(): void {
  }

  ngOnChanges(changes: SimpleChanges): void {
    let newchanges = changes["getEditObj"].currentValue;
    if (newchanges) {
      this.todoform.form.patchValue(newchanges);
      this.isineditmode = true;
    }
  }

  @Output() newtodo = new EventEmitter<ItodoArr>;
  @Output() updatetodo = new EventEmitter<ItodoArr>;


  formsubmit(todoform: NgForm) {
    //  console.log(todoform)
    if (todoform.invalid) {
      todoform.form.markAllAsTouched();
      return;
    }

    let newobj: ItodoArr = todoform.value
    todoform.reset();
    newobj.todoid = this._UuidService.uniqueId();
    this.newtodo.emit(newobj)

    this._MatSnackBar.open(`NEW TODO ADDED SUCCESSFULLY !!`, `close`, {
      horizontalPosition: 'left',
      verticalPosition: 'top',
      duration: 3000
    })


  }

  onupdate() {
    let updateid = this.getEditObj.todoid
    let updatedobj = { ...this.todoform.form.value, todoid: updateid };
    console.log(updatedobj)
    this.updatetodo.emit(updatedobj);
    this.todoform.reset();

    this._MatSnackBar.open(`TODO WITH ID ${updateid} UPDATED SUCCESSFULLY !!`, `close`, {
      horizontalPosition: 'left',
      verticalPosition: 'top',
      duration: 3000
    })

    this.isineditmode = false;

  }


}
