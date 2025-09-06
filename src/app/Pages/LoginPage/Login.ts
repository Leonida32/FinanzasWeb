import { Component, ChangeDetectionStrategy, signal  } from "@angular/core";
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import {MatButtonModule} from '@angular/material/button';
import { MatIconModule } from "@angular/material/icon";
import { Usuarios } from "../../Models/Usuarios";
import { FormsModule } from "@angular/forms";
import { FinanzasServices } from "../../Models/FinanzasServices";
import { HttpClient } from "@angular/common/http";
import { Clientes } from "../../Models/Clientes";
import { Router } from "@angular/router";
import { ClienteslSingleton } from "../../Models/ClientesSingleton";

@Component({
    selector: 'app-login',
    templateUrl: './Login.html',    
    styleUrls: ['./Login.css'],
    imports: [MatFormFieldModule, MatInputModule, MatButtonModule,MatIconModule, FormsModule ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class LoginPage 
{
    services:FinanzasServices;
    rout:Router;senddata:ClienteslSingleton;
    constructor(http:HttpClient, routw:Router, senddata:ClienteslSingleton)
    { this.services = new FinanzasServices(http); this.rout = routw; this.senddata = senddata; }
    user: Usuarios = {User: '', Password: '', ID: 1};
    hide = signal(true);
    clickEvent(event: MouseEvent){
        this.hide.set(!this.hide());
        event   .stopPropagation();
    }

    login():void {
        console.log('datos a enviar al post: ',this.user);
        let respuesta:Clientes;
        this.services.Iniciarsesion(this.user).then(
            res => {
                console.log('Login successful', res); respuesta = res;  
                // You can navigate to another page or perform other actions here
                this.senddata.sendClientes(respuesta);
                this.rout.navigate(['/Home']);
                
            }
        ).catch(
            err => {
                console.error('Login failed', err);
                // Handle login failure (e.g., show an error message)
            }
        );
        
        
    }
}
