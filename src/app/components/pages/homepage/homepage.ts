import { Component } from '@angular/core';
import { Title } from "../../title/title";
import { AboutUs } from "../../about-us/about-us";
import { Sponsors } from "../../sponsors/sponsors";

@Component({
  selector: 'app-homepage',
  imports: [Title, AboutUs, Sponsors],
  templateUrl: './homepage.html',
  styleUrl: './homepage.css',
})
export class Homepage {}
