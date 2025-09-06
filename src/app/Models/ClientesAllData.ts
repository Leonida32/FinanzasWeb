import { Cuentas } from "./Cuentas";
import { Usuarios } from "./Usuarios";

export interface ClientesalData {
        ID: number; 
        Nombre:string; 
        Apellido:string;
        Email:string; 
        Telefono:string;
        Usuario:Usuarios;
        Cuentas:Cuentas[]
}