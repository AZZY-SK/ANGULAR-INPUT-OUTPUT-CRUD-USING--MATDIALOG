import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { Todo1Component } from './shared/component/todo/todo1/todo1.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatButtonModule } from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import {MatSnackBarModule} from '@angular/material/snack-bar';
import { StudentComponent } from './shared/component/student tsk/student/student.component';
import { TododashboardComponent } from './shared/component/tododashboard/tododashboard.component';
import { TodoformComponent } from './shared/component/tododashboard/todoform/todoform.component';
import { TodolistComponent } from './shared/component/tododashboard/todolist/todolist.component';
import { FormsModule } from '@angular/forms';
import {MatDialogModule} from '@angular/material/dialog';
import { GetConfirmComponent } from './shared/component/get-confirm/get-confirm.component';
import { CommonModule } from '@angular/common';


@NgModule({
  declarations: [
    AppComponent,
    Todo1Component,
    StudentComponent,
    TododashboardComponent,
    TodoformComponent,
    TodolistComponent,
    GetConfirmComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule,
    FormsModule,
    MatDialogModule,
    CommonModule

  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
