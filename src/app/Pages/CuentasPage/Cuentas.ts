import { ChangeDetectionStrategy, Component } from "@angular/core";
import { MatButtonModule } from "@angular/material/button";
import { MatCardModule } from "@angular/material/card";
import { ClientesalData } from "../../Models/ClientesAllData";
@Component({
    selector: "Card-Cuentas",
    templateUrl: "./Cuentas.html",
    imports: [MatCardModule, MatButtonModule],
    styleUrl: "./Cuentas.css",
    changeDetection: ChangeDetectionStrategy.OnPush,

})

export class Cuentas {
    prueba: ClientesalData =
        {
            ID: 1, Nombre: "Francheli", Apellido: "Ramirez", Telefono: "123456789",
            Email: "franchelisramirez", Usuario: { ID: 1, User: "francheli", Password: "1234" },
            Cuentas: [{ ID: 1, Transacciones: [], NombredeCuenta: "Cuenta de Ahorros" }]
        }

};