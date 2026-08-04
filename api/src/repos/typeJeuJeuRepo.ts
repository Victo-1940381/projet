import db from "@src/config/db";
import { ITypeJeuJeu } from "@src/models/typeJeuJeuModel";
import { RowDataPacket } from "mysql2";

async function getToutTypeJeuJeu(): Promise<ITypeJeuJeu[]> {
    const [rows] = await db.query<(ITypeJeuJeu & RowDataPacket)[]>('SELECT * FROM type_jeu_jeu');
    return rows as ITypeJeuJeu[];
}
async function getTypeJeuJeuParJeu(jeu: number): Promise<ITypeJeuJeu[]> {
    const [rows] = await db.execute<(ITypeJeuJeu & RowDataPacket)[]>('SELECT type_jeu FROM type_jeu_jeu WHERE jeu = ?', [jeu]);
    return rows as ITypeJeuJeu[];
}
async function getTypeJeuJeuParTypeJeu(type_jeu: number): Promise<ITypeJeuJeu[]> {
    const [rows] = await db.execute<(ITypeJeuJeu & RowDataPacket)[]>('SELECT jeu FROM type_jeu_jeu WHERE type_jeu = ?', [type_jeu]);
    return rows as ITypeJeuJeu[];
}
async function ajoutTypeJeuJeu(typeJeuJeu: ITypeJeuJeu): Promise<void> {
    await db.execute('INSERT INTO type_jeu_jeu (jeu, type_jeu) VALUES (?, ?)',
        [typeJeuJeu.jeu, typeJeuJeu.type_jeu]);
}
async function deleteTypeJeuJeu(jeu: number, type_jeu: number): Promise<void> {
    await db.execute('DELETE FROM type_jeu_jeu WHERE jeu = ? AND type_jeu = ?', [jeu, type_jeu]);
}
async function deleteTypeJeuJeuParJeu(jeu: number): Promise<void> {
    await db.execute('DELETE FROM type_jeu_jeu WHERE jeu = ?', [jeu]);
}
async function deleteTypeJeuJeuParTypeJeu(type_jeu: number): Promise<void> {
    await db.execute('DELETE FROM type_jeu_jeu WHERE type_jeu = ?', [type_jeu]);
}
export default{
    getToutTypeJeuJeu,
    getTypeJeuJeuParJeu,
    getTypeJeuJeuParTypeJeu,
    ajoutTypeJeuJeu,
    deleteTypeJeuJeu,
    deleteTypeJeuJeuParJeu,
    deleteTypeJeuJeuParTypeJeu
};