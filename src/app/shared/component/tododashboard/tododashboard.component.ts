import { Component, OnInit } from '@angular/core';
import { ItodoArr } from '../model/todo';
import { todoArr } from '../const/tododata';

@Component({
  selector: 'app-tododashboard',
  templateUrl: './tododashboard.component.html',
  styleUrls: ['./tododashboard.component.scss']
})
export class TododashboardComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }
     
   todoArr:Array<ItodoArr>=todoArr;
   editobj!:ItodoArr
  
   
   newobj(todo:ItodoArr){
          
    // console.log(todo);
      this.todoArr.unshift(todo); 
      

   }

   onedittodo(todo:ItodoArr){
          //  console.log(todo)  
          // this.editobj=todo;   

         this.editobj=todo
   }

   updatetodo(updtodo:ItodoArr){
           let getindex=this.todoArr.findIndex(t=>t.todoid===updtodo.todoid)  
          //  console.log(getindex)   
         this.todoArr[getindex]=updtodo

   }


   ondeletetodo(todoid:string){
           const getindex=this.todoArr.findIndex(t=>t.todoid===todoid);
           this.todoArr.splice(getindex,1);
   }
       
}
