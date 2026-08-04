import db from "@src/config/db";
import { RowDataPacket } from "mysql2";
import { IEditeurJeu } from "@src/models/editeurJeuModel";

type EditeurJeuData = IEditeurJeu & RowDataPacket;

async function getToutEditeurJeu(): Promise<IEditeurJeu[]> {
const [rows] = await db.query<EditeurJeuData[]>('SELECT * FROM editeur_jeu');
    return rows;
}
async function getEditeurJeuParJeu(jeu: number): Promise<IEditeurJeu[]> {
const [rows] = await db.execute<EditeurJeuData[]>('SELECT editeur FROM editeur_jeu  inner join editeurs on editeur_jeu.editeur = editeurs.id WHERE editeur_jeu.jeu = ? and editeurs.status = 1', [jeu]);
    return rows;
}
async function getEditeurJeuParEditeur(editeur: number): Promise<IEditeurJeu[]> {
    const [rows] = await db.execute<EditeurJeuData[]>('SELECT jeu FROM editeur_jeu inner join jeux on editeur_jeu.jeu = jeux.id WHERE editeur_jeu.editeur = ? and jeux.status = 1', [editeur]);
    return rows;
}
async function ajoutEditeurJeu(editeurJeu: IEditeurJeu): Promise<void> {
    await db.execute('INSERT INTO editeur_jeu (jeu, editeur) VALUES (?, ?)',
        [editeurJeu.jeu, editeurJeu.editeur]);
}
async function deleteUnEditeurJeu(jeu: number, editeur: number): Promise<void> {
    await db.execute('DELETE FROM editeur_jeu WHERE jeu = ? AND editeur = ?', [jeu, editeur]);
}
async function deleteEditeurJeuParJeu(jeu: number): Promise<void> {
    await db.execute('DELETE FROM editeur_jeu WHERE jeu = ?', [jeu]);
}
async function deleteEditeurJeuParEditeur(editeur: number): Promise<void> {
    await db.execute('DELETE FROM editeur_jeu WHERE editeur = ?', [editeur]);
}
export default {
    getToutEditeurJeu,
    getEditeurJeuParJeu,
    getEditeurJeuParEditeur,
    ajoutEditeurJeu,
    deleteUnEditeurJeu,
    deleteEditeurJeuParJeu,
    deleteEditeurJeuParEditeur
};