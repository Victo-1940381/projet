import { RowDataPacket } from "mysql2/promise";

export interface IUtilisateur   {
    id?: number; // @PK
    nom: string;
    mot_de_passe: string;
    admin: boolean;
}