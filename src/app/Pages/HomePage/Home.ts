import { Component } from "@angular/core";
import { Cuentas } from "../CuentasPage/Cuentas";

@Component({
  selector: "app-home",
  templateUrl: "./Home.html",
  styleUrls: ["./Home.css"],
  imports: [Cuentas]
})

export class HomeComponent {
  title = "Administrador de Finanzas Personal";
}
