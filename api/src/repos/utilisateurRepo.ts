import db from "@src/config/db";
import { IUtilisateur } from "@src/models/utilisateurModel";
import { RowDataPacket } from "mysql2";

async function getToutUtilisateurs(): Promise<IUtilisateur[]> {
    const [rows] = await db.query<(IUtilisateur & RowDataPacket)[]>('SELECT * FROM utilisateurs ORDER BY nom ASC');
    return rows;
}
async function getUtilisateurParId(id: number): Promise<IUtilisateur | null> {
    const [rows] = await db.execute<(IUtilisateur & RowDataPacket)[]>('SELECT * FROM utilisateurs WHERE id = ?', [id]);
    return rows.length > 0 ? rows[0] : null;
}
async function getUtilisateurParNom(nom: string): Promise<IUtilisateur | null> {
    const [rows] = await db.execute<(IUtilisateur & RowDataPacket)[]>('SELECT * FROM utilisateurs WHERE nom = ?', [nom]);
    return rows.length > 0 ? rows[0] : null;
}
async function ajoutUtilisateur(utilisateur: IUtilisateur): Promise<void> {
    await db.execute('INSERT INTO utilisateurs (nom, mot_de_passe, admin) VALUES (?, ?, ?)', 
        [utilisateur.nom, utilisateur.mot_de_passe, utilisateur.admin]);
}
async function updateUtilisateur(id: number, utilisateur: IUtilisateur): Promise<void> {
    await db.execute('UPDATE utilisateurs SET nom = ?, mot_de_passe = ?, admin = ? WHERE id = ?',
        [utilisateur.nom, utilisateur.mot_de_passe, utilisateur.admin, id]);
}
async function updateAdmin(id: number, admin: boolean): Promise<void> {
    await db.execute('UPDATE utilisateurs SET admin = ? WHERE id = ?', [admin, id]);
}
async function updateMotDePasse(id: number, mot_de_passe: string): Promise<void> {
    await db.execute('UPDATE utilisateurs SET mot_de_passe = ? WHERE id = ?', [mot_de_passe, id]);
}
async function deleteUtilisateur(id: number): Promise<void> {
    await db.execute('DELETE FROM utilisateurs WHERE id = ?', [id]);
}
export default {
    getToutUtilisateurs,
    getUtilisateurParId,
    getUtilisateurParNom,
    ajoutUtilisateur,
    updateUtilisateur,
    updateAdmin,
    updateMotDePasse,
    deleteUtilisateur
};