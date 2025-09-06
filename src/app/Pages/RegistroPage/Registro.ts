import { Component,ChangeDetectionStrategy,signal } from "@angular/core";
import { Clientes } from "../../Models/Clientes";
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import {MatButtonModule} from '@angular/material/button';
import { MatIconModule } from "@angular/material/icon";
import { FormsModule } from "@angular/forms";

@Component({
    selector: 'app-Registro',
    templateUrl: './Registro.html', 
    styleUrls: ['./Registro.css']   ,
    imports: [MatFormFieldModule, MatInputModule, MatButtonModule,MatIconModule, FormsModule ],
    changeDetection: ChangeDetectionStrategy.OnPush
})

export class ResgistoPage{
    Clientes:Clientes = {ID:1, Nombre:'', Apellido:'', Email:'', Telefono:'', Usuario:{ID:1, User:'', Password:''}};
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
}