import { RowDataPacket } from "mysql2/promise";

export interface IEditeur  {
    id?: number; // @PK
    nom: string;
    description?: string;
    annee_fondation: number;
    creer_par: number;
    status: number;
}