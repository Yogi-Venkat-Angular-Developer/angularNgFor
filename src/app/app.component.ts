import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
isRecipes : boolean = false;
isProduct : boolean = false;


fun1(){
  if(this.isProduct){
    this.isProduct = false
  }else{
    this.isProduct=true
    this.isRecipes=false
  }
};

fun2(){
  if(this.isRecipes){
    this.isRecipes=false
  }else{
    this.isRecipes=true
    this.isProduct=false
  }
}
}
