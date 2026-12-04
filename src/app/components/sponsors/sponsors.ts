import { Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { ionStar, ionStarOutline } from "@ng-icons/ionicons"

@Component({
  selector: 'app-sponsors',
  imports: [NgIcon],
  templateUrl: './sponsors.html',
  styleUrl: './sponsors.css',
  viewProviders : [provideIcons({
    ionStarOutline,
    ionStar
  })]
})
export class Sponsors {
  
}
