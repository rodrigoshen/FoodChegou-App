import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { provideIcons, NgIcon } from '@ng-icons/core';
import { heroChevronRight, heroChevronLeft } from "@ng-icons/heroicons/outline"

@Component({
  selector: 'app-title',
  imports: [NgOptimizedImage, NgIcon],
  templateUrl: './title.html',
  styleUrl: './title.css',
  viewProviders: [ provideIcons({
    heroChevronLeft,
    heroChevronRight
  })]
})
export class Title {}
