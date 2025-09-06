import { Cuentas } from "../Pages/CuentasPage/Cuentas";
import { Usuarios } from "./Usuarios";

export interface Clientes {
    ID: number; 
    Nombre:string; 
    Apellido:string;
    Email:string; 
    Telefono:string;    
    Usuario:Usuarios;
}