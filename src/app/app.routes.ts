import { Routes } from '@angular/router';
import { Features } from './components/pages/features/features';
import { Homepage } from './components/pages/homepage/homepage';
import { AboutUs } from './components/about-us/about-us';
import { Contact } from './components/contact/contact';
import { Purchase } from './components/purchase/purchase';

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
    },
    {
        path : "purchase",
        title : "FoodChegou - Purchase",
        component : Purchase
    },
    {
        path : "contact",
        title : "FoodChegou - Contact",
        component : Contact
    },
];
