import db from "@src/config/db";
import { IDeveloppeur } from "@src/models/developpeurModel";
import { RowDataPacket } from "mysql2";

async function getToutDeveloppeurs():Promise<IDeveloppeur[]> {
    const [rows] = await db.query<RowDataPacket[]>('SELECT * FROM developpeurs ORDER BY nom ASC');
    return rows as IDeveloppeur[];
}
async function getToutDeveloppeursApprouves():Promise<IDeveloppeur[]> {
    const [rows] = await db.query<RowDataPacket[]>('SELECT * FROM developpeurs WHERE status = 1 ORDER BY nom ASC');
    return rows as IDeveloppeur[];
}
async function getToutDeveloppeursAttente():Promise<IDeveloppeur[]> {
    const [rows] = await db.query<RowDataPacket[]>('SELECT * FROM developpeurs WHERE status = 2 ORDER BY nom ASC');
    return rows as IDeveloppeur[];
}
async function getDeveloppeurParId(id: number): Promise<IDeveloppeur | null> {
    const [rows] = await db.execute<RowDataPacket[]>('SELECT * FROM developpeurs WHERE id = ?', [id]);
    return rows.length > 0 ? (rows[0] as IDeveloppeur) : null;
}
async function getDeveloppeurParAnnee(Debut: number, Fin: number): Promise<IDeveloppeur[]> {
    const [rows] = await db.execute<RowDataPacket[]>('SELECT * FROM developpeurs WHERE annee_fondation BETWEEN ? AND ? && status = 1', [Debut, Fin]);
    return rows as IDeveloppeur[];
}
async function ajoutDeveloppeur(developpeur: IDeveloppeur): Promise<void> {
    await db.execute('INSERT INTO developpeurs (nom, description, annee_fondation, lieu_siege_social, creer_par, status) VALUES (?, ?, ?, ?, ?, ?)',
        [developpeur.nom, developpeur.description || null, developpeur.annee_fondation, developpeur.lieu_siege_social || null, developpeur.creer_par, developpeur.status]);
}
async function updateDeveloppeur(id: number, developpeur: IDeveloppeur): Promise<void> {
    await db.execute('UPDATE developpeurs SET nom = ?, description = ?, annee_fondation = ?, lieu_siege_social = ?, creer_par = ?, status = ? WHERE id = ?',
        [developpeur.nom, developpeur.description || null, developpeur.annee_fondation, developpeur.lieu_siege_social || null, developpeur.creer_par, developpeur.status, id]);
}
async function updateStatusDeveloppeur(id: number, status: number): Promise<void> {
    await db.execute('UPDATE developpeurs SET status = ? WHERE id = ?', [status, id]);
}
async function deleteDeveloppeur(id: number): Promise<void> {
    await db.execute('DELETE FROM developpeurs WHERE id = ?', [id]);
}
export default{
    getToutDeveloppeurs,
    getToutDeveloppeursApprouves,
    getToutDeveloppeursAttente,
    getDeveloppeurParId,
    getDeveloppeurParAnnee,
    ajoutDeveloppeur,
    updateDeveloppeur,
    updateStatusDeveloppeur,
    deleteDeveloppeur
};