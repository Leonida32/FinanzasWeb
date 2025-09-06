import { Component,ChangeDetectionStrategy,signal } from "@angular/core";
import { Clientes } from "../../Models/Clientes";
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import {MatButtonModule} from '@angular/material/button';
import { MatIconModule } from "@angular/material/icon";
import { FormsModule } from "@angular/forms";
import { FinanzasServices } from "../../Models/FinanzasServices";
import { HttpClient } from "@angular/common/http";

@Component({
    selector: 'app-Registro',
    templateUrl: './Registro.html', 
    styleUrls: ['./Registro.css']   ,
    imports: [MatFormFieldModule, MatInputModule, MatButtonModule,MatIconModule, FormsModule ],
    changeDetection: ChangeDetectionStrategy.OnPush
})

export class ResgistoPage{
    constructor(htt:HttpClient) {this.FinanServices= new FinanzasServices(htt);}
       private FinanServices:FinanzasServices;

    Clientes:Clientes = {ID:1, Nombre:'', Apellido:'', Email:'', Telefono:'', Usuario:{ID:1, User:'', Password:''}};
    Clavesiguales:boolean= false ; 
    Usuarioenuso:boolean = false; 
    hide = signal(true);    
        clickEvent(event:MouseEvent){
        this.hide.set(!this.hide());
        event.stopPropagation();
    }
    hide2 = signal(true);
    clickEvent2(event:MouseEvent){
        this.hide2.set(!this.hide2());
        event.stopPropagation();
    }

    ValidationClave(event: Event):void{
        console.log(this.Clientes.Usuario.Password);
        const input = (event.target as HTMLInputElement);
        const Passw = input.value;  
        if(this.Clientes.Usuario.Password != Passw)
            {
                input.style.borderColor = "red"; this.Clavesiguales = false ; 
            }
        else  {
            input.style.borderColor = "green";  this.Clavesiguales = true; 
        }
    }
    ValidationUsuario(event:Event):void{
        const input:HTMLInputElement = event.target as HTMLInputElement;
        var usuario:string = input.value;
        this.FinanServices.Validarusuario(usuario).then(valur => this.Usuarioenuso = valur,
            err => console.warn(err));
        if (this.Usuarioenuso){
            input.style.borderColor = "red";
        } else { 
            input.style.borderColor = "green";
        }
    }
    Registrarse():void{
        this.FinanServices.Registrarse(this.Clientes).then(value => console.log(value), err => console.error(err));
    }
}