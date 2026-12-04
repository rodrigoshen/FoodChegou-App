import { Component, Inject, signal, PLATFORM_ID, WritableSignal } from '@angular/core';
import { isPlatformBrowser } from "@angular/common";
import { NgOptimizedImage, NgClass } from '@angular/common';
import { navData, NavItem } from './nav-data';
import { MatIconModule } from "@angular/material/icon";
import { ElementRef } from '@angular/core';
import { HostListener } from '@angular/core';
import { NgIcon, provideIcons } from "@ng-icons/core";
import { heroHomeMini, heroXMarkMini } from "@ng-icons/heroicons/mini"
import { heroInformationCircleSolid } from "@ng-icons/heroicons/solid";
import { heroBars3 } from "@ng-icons/heroicons/outline" 
import { heroAdjustmentsHorizontal, heroShoppingBag, heroPhone } from "@ng-icons/heroicons/outline";
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [
    NgOptimizedImage,
    NgClass,
    MatIconModule,
    NgIcon,
    RouterLink
],
  templateUrl: './header.html',
  styleUrl: './header.css',
  viewProviders : [provideIcons({
    heroHomeMini,
    heroXMarkMini,
    heroInformationCircleSolid,
    heroBars3,
    heroAdjustmentsHorizontal,
    heroShoppingBag,
    heroPhone
  })],
  
})
export class Header {

  collapsed = false;
  navData : NavItem[] = navData;
  screenWidth : number = 0;
  
  constructor( 
    private elementRef : ElementRef,
    @Inject(PLATFORM_ID) private platform_id : Object
  ) {}

  toggleCollapse() : void {
    this.collapsed = !this.collapsed;

    console.log("collapsed: ", this.collapsed);
  }

  closeSideNav() : void {
    this.collapsed = false;
  }

  getWindowValue() : any {
    if ( !isPlatformBrowser(this.platform_id) ) {
      return null
    }
  
      this.screenWidth = window.innerWidth;
      
      return this.screenWidth;
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event : MouseEvent) {
    if ( !this.collapsed ) return;

    const clickedInside = this.elementRef.nativeElement.contains(event.target);
    if(!clickedInside) {
      this.collapsed = false;
    }
  }

    @HostListener('document:scroll', ['$event'])
    onSlideEvent(event : Event) {

      addEventListener("scroll", () => {
        
        const headerBackground = document.getElementsByClassName("header-background");

        if (window.scrollY > 200 ) {
        
        headerBackground[0].classList.add("scrolled");

        } else {
          
          headerBackground[0].classList.remove("scrolled");

        }
        
      });
    }

  }
