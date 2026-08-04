import db from "@src/config/db";
import { ITypeJeu } from "@src/models/typeJeuModel";
import type { RowDataPacket } from "mysql2";

async function getToutTypeJeu(): Promise<ITypeJeu[]> {
    const [rows] = await db.query<RowDataPacket[]>('SELECT * FROM type_jeu ORDER BY nom ASC');
    return rows as ITypeJeu[];
}
async function getTypeJeuParId(id: number): Promise<ITypeJeu | null> {
    const [rows] = await db.execute<RowDataPacket[]>('SELECT * FROM type_jeu WHERE id = ?', [id]);
    return rows.length > 0 ? (rows[0] as ITypeJeu) : null;
}
async function ajoutTypeJeu(typeJeu: ITypeJeu): Promise<void> {
    await db.execute('INSERT INTO type_jeu (nom) VALUES (?)',
        [typeJeu.nom]);
}
async function updateTypeJeu(id: number, typeJeu: ITypeJeu): Promise<void> {
    await db.execute('UPDATE type_jeu SET nom = ? WHERE id = ?',
        [typeJeu.nom, id]);
}
async function deleteTypeJeu(id: number): Promise<void> {
    await db.execute('DELETE FROM type_jeu WHERE id = ?', [id]);
}
export default {
    getToutTypeJeu,
    getTypeJeuParId,
    ajoutTypeJeu,
    updateTypeJeu,
    deleteTypeJeu
};