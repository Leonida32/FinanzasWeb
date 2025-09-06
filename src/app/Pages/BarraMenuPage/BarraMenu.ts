import { Component } from "@angular/core";
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
@Component({
  selector: "Menubar",
  templateUrl: "./BarraMenu.html",
  imports: [MatToolbarModule, MatButtonModule,
                 MatIconModule, MatMenuModule],
  styleUrls: ["./BarraMenu.css"]
})
export class BarraMenu {
  Titulo: string = "Finanzas Web";

}   