import { Movimientos } from "./Movimientos";
export interface Cuentas{
    ID: number; 
    NombredeCuenta:string;
    Transacciones: Movimientos[];
}