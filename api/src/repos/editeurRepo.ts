import db from "@src/config/db";
import { RowDataPacket } from "mysql2";
import { IEditeur } from "@src/models/editeurModel";

type EditeurData = IEditeur & RowDataPacket;

async function getToutEditeurs(): Promise<IEditeur[]> {
    const [rows] = await db.query<EditeurData[]>('SELECT * FROM editeurs ORDER BY nom ASC');
    return rows as IEditeur[];
}
async function getToutEditeursAttente():Promise<IEditeur[]> {
    const [rows] = await db.query<EditeurData[]>('SELECT * FROM editeurs WHERE status = 2 ORDER BY nom ASC');
    return rows as IEditeur[];
}
async function getToutEditeursApprouves(): Promise<IEditeur[]> {
    const [rows] = await db.query<EditeurData[]>('SELECT * FROM editeurs WHERE status = 1 ORDER BY nom ASC');
    return rows as IEditeur[];
}
async function getEditeurParId(id: number): Promise<IEditeur | null> {
    const [rows] = await db.query<EditeurData[]>('SELECT * FROM editeurs WHERE id = ?', [id]);
    return rows.length > 0 ? rows[0] as IEditeur : null;
}
async function getEditeurParAnnee(Debut: number, Fin: number): Promise<IEditeur[]> {
    const [rows] = await db.query<EditeurData[]>('SELECT * FROM editeurs WHERE annee_fondation BETWEEN ? AND ? && status = 1', [Debut, Fin]);
    return rows as IEditeur[];
}
async function ajoutEditeur(editeur: IEditeur): Promise<void> {
    await db.execute('INSERT INTO editeurs (nom, description, annee_fondation, creer_par, status) VALUES (?, ?, ?, ?, ?)',
        [editeur.nom, editeur.description || null, editeur.annee_fondation, editeur.creer_par, editeur.status]);
}
async function updateEditeur(id: number, editeur: IEditeur): Promise<void> {
    await db.execute('UPDATE editeurs SET nom = ?, description = ?, annee_fondation = ?, creer_par = ?, status = ? WHERE id = ?',
        [editeur.nom, editeur.description || null, editeur.annee_fondation, editeur.creer_par, editeur.status, id]);
}
async function updateStatusEditeur(id: number, status: number): Promise<void> {
    await db.execute('UPDATE editeurs SET status = ? WHERE id = ?', [status, id]);
}
async function deleteEditeur(id: number): Promise<void> {
    await db.execute('DELETE FROM editeurs WHERE id = ?', [id]);
}
export default{
    getToutEditeurs,
    getToutEditeursApprouves,
    getToutEditeursAttente,
    getEditeurParId,
    getEditeurParAnnee,
    ajoutEditeur,
    updateEditeur,
    updateStatusEditeur,
    deleteEditeur
};