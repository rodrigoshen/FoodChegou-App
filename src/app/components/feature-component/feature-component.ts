import { Component } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { ionBicycleOutline, ionCardOutline, ionHourglassOutline, ionOptionsOutline, ionPricetagsOutline, ionRestaurantOutline } from '@ng-icons/ionicons';

@Component({
  selector: 'app-feature-component',
  imports: [NgOptimizedImage, NgIcon],
  templateUrl: './feature-component.html',
  styleUrl: './feature-component.css',
  viewProviders: [ provideIcons({
    ionHourglassOutline,
    ionBicycleOutline,
    ionCardOutline,
    ionRestaurantOutline,
    ionOptionsOutline,
    ionPricetagsOutline
  })]
})
export class FeatureComponent {}
