import { HttpClient } from "@angular/common/http";
import { Clientes } from "./Clientes";
import { Usuarios } from "./Usuarios";
import { Cuentas } from "./Cuentas";


export class FinanzasServices {
    uri: string = 'https://localhost:7195/api/RegistroFinanza/Validarusuario'
    readonly http: HttpClient;
    constructor(htt: HttpClient) { this.http = htt; }

    Iniciarsesion(user: Usuarios): Promise<Clientes> {
        return new Promise<Clientes>((resolve, reject) => {
            var urilogin: string = 'https://localhost:7195/api/FinanzapersonalCl/Login';
            this.http.post<Clientes>(urilogin, user).subscribe({
                next: (res) => { resolve(res); },
                error: (err) => { reject(err); }
            });
        }
        );
    }

    GetCuentas(ID: number): Promise<Cuentas> {
        return new Promise<Cuentas>((resolve, reject) => {
            var uriget = 'https://localhost:7195/api/FinanzapersonalCl/';
            var get = this.http.get<Cuentas>(uriget + ID).subscribe({
                next: (res) => { resolve(res) },
                error: (err) => { reject(err); }
            })
        })
    }
    Validarusuario(Usuario: string): Promise<boolean> {
        return new Promise<boolean>((resolve, reject) => {
            var uri: string = 'https://localhost:7195/api/RegistroFinanza/Validarusuario';
            this.http.post(uri, Usuario).subscribe({
                next: next => { console.log(next); resolve(next as boolean) },
                error: cat => reject(cat)
            });
        });
    }
    Registrarse(Clientes: Clientes): Promise<string> {
        return new Promise<string>((resolve, reject) => {
            var uri: string = 'https://localhost:7195/api/RegistroFinanza';
            this.http.post(uri, Clientes).subscribe({
                next: nes => resolve(nes.toString()),
                error: err => reject(err)
            });
        });
    }
}


