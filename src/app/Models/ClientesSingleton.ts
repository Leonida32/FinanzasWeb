import { Injectable } from "@angular/core";
import { BehaviorSubject } from "rxjs";
import { Clientes } from "./Clientes";

@Injectable({providedIn: 'root'})

export class ClienteslSingleton
{
    private Clientes = new BehaviorSubject<Clientes | null>(null);
    Clientes$ = this.Clientes.asObservable();

    sendClientes(da:Clientes){
        this.Clientes.next(da);
    }
}