import { RowDataPacket } from "mysql2/promise";

export interface IPlateforme  {
    id?: number; // @PK
    nom: string;
}