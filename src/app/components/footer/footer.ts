import { Component } from '@angular/core';
import { Form } from "../form/form";
import { NgOptimizedImage } from "@angular/common";
import { NgIcon, provideIcons } from "@ng-icons/core";
import { heroPhone } from '@ng-icons/heroicons/outline';
import { ionMailOutline } from "@ng-icons/ionicons"
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-footer',
  imports: [Form, NgOptimizedImage, NgIcon, RouterLink],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
  viewProviders: [ provideIcons({
    heroPhone,
    ionMailOutline
  })]
  
})
export class Footer {}
