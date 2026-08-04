import { RowDataPacket } from "mysql2/promise";

export interface IDeveloppeur  
{
    id?: number; // @PK
    nom: string;
    description?: string;
    annee_fondation: number;
    lieu_siege_social?: string;
    creer_par: number;
    status: number;
}