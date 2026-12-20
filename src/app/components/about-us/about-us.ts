import { Component, PLATFORM_ID } from '@angular/core';
import { NgOptimizedImage } from "@angular/common";
import { Inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-about-us',
  imports: [NgOptimizedImage, RouterLink],
  templateUrl: './about-us.html',
  styleUrl: './about-us.css',
})
export class AboutUs {

  screenWidth: number = 0;
  currentUrl: string = "";

  constructor(
    @Inject(PLATFORM_ID) private platform_id: Object,
    private router : Router
  ) {}

  ngOnInit() {
    console.log(this.router.url);
    this.currentUrl = this.router.url;
  }

  getWindowValue() : any {
    if ( !isPlatformBrowser(this.platform_id) ) {
      return null
    }
  
      this.screenWidth = window.innerWidth;
      
      return this.screenWidth;
  }

}
