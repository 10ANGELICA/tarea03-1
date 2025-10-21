import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './navbar/navbar';
import { Info01 } from "./info01/info01";
import { Info02 } from "./info02/info02";
import { Info03 } from "./info03/info03";
import { Info04 } from './info04/info04';



@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Info01, Info02, Info03, Info04],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('mi-proyectos');
}
