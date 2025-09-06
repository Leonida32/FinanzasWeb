import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { BarraMenu } from './Pages/BarraMenuPage/BarraMenu';
import { Cuentas } from './Pages/CuentasPage/Cuentas';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, BarraMenu, Cuentas],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'FinanzasWeb';
}
