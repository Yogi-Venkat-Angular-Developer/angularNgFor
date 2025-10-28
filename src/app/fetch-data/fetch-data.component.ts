import { Component } from '@angular/core';

@Component({
  selector: 'app-fetch-data',
  templateUrl: './fetch-data.component.html',
  styleUrls: ['./fetch-data.component.css']
})
export class FetchDataComponent {
  title = 'forInAng';
  products : any[] = [];
  isProduct : boolean = false

  constructor() {
    fetch(`https://fakestoreapi.com/products`)
      .then((res) => res.json())
      .then((data) => this.products = data)}

      fun1(){
        if(this.isProduct){
          this.isProduct = false
        }else{
          this.isProduct=true
        }
      }

  // products =[
  //   {
  //     img : "../../assets/ngLogo.png",
  //     name : "Angular",
  //     age : 12,
  //     introduced : 'google'
  //   },
  //   {
  //     img : "../../assets/reactLogo.png",
  //     name : "React",
  //     age : 9,
  //     introduced : 'Facebook'
  //   },
  //   {
  //     img : "../../assets/tsLogo.png",
  //     name : "Type-Script",
  //     age : 14,
  //     introduced : 'Microsoft'
  //   },
  // ];

  // fun1(){
  //   alert(`${this.products[0].name} You have clicked `)
  // }
}
