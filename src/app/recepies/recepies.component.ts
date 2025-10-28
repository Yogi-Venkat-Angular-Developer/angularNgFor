import { Component } from '@angular/core';

@Component({
  selector: 'app-recepies',
  templateUrl: './recepies.component.html',
  styleUrls: ['./recepies.component.css']
})
export class RecepiesComponent {
  recipe : any[] = []
constructor(){
  fetch(`https://dummyjson.com/recipes`).then((res) => res.json()).then((data) => (this.recipe= data.recipes))
}
}
