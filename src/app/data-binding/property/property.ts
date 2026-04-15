import { Component } from '@angular/core';

@Component({
  selector: 'app-property',
  imports: [],
  templateUrl: './property.html',
  styleUrl: './property.css',
})
export class Property {
  imageUrl="images/Cognizant_Logo.jpg";
  chnageImage(){
    this.imageUrl="images/building.jpeg";
  }
}
