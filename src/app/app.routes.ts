import { Routes } from '@angular/router';
import { Features } from './components/pages/features/features';
import { Homepage } from './components/pages/homepage/homepage';
import { AboutUs } from './components/about-us/about-us';

export const routes: Routes = [
    {
        path : "",
        title : "FoodChegou - Home",
        component : Homepage
    },
    {
        path : "features",
        title : "FoodChegou - Features",
        component : Features
    },
    {
        path : "about",
        title : "FoodChegou - About Us",
        component : AboutUs
    }
];
