import { RowDataPacket } from "mysql2/promise";

export interface IStatus  {
    id?: number; // @PK
    nom: string;
}