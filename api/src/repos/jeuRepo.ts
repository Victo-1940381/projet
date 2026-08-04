import db from "@src/config/db";
import {IJeux} from "../models/jeuxModel";
import { ResultSetHeader, RowDataPacket } from "mysql2/promise";

async function getToutJeux(): Promise<IJeux[]> {
    const [rows] = await db.query<RowDataPacket[]>('SELECT * FROM jeux ORDER BY nom ASC');
    return rows as unknown as IJeux[];
}
async function getToutJeuxApprouves(): Promise<IJeux[]> {
    const [rows] = await db.query<RowDataPacket[]>('SELECT * FROM jeux WHERE status = 1 ORDER BY nom ASC');
    return rows as unknown as IJeux[];
}
async function getToutJeuxAttente():Promise<IJeux[]> {
    const [rows] = await db.query<RowDataPacket[]>('SELECT * FROM jeux WHERE status = 2 ORDER BY nom ASC');
    return rows as IJeux[];
}
async function getJeuParId(id: number): Promise<IJeux | null>{
    const [rows] = await db.execute<RowDataPacket[]>('SELECT * FROM jeux WHERE id = ?', [id]);

    return rows.length > 0 ? rows[0] as IJeux : null;
}
async function ajoutJeu(jeu: IJeux): Promise<number> {
  const [resultat]= await db.execute<ResultSetHeader>('INSERT INTO jeux (nom, description, note,status,date_de_sortie,creer_par) VALUES (?, ?, ?, ?, ?, ?)',
         [jeu.nom, jeu.description || null, jeu.note, jeu.status, jeu.date_de_sortie, jeu.creer_par]);
         
    return resultat.insertId;
}
async function updateJeu(id: number, jeu: IJeux): Promise<void> {
    await db.execute('UPDATE jeux SET nom = ?, description = ?, note = ?, status = ?, date_de_sortie = ?, creer_par = ? WHERE id = ?',
        [jeu.nom, jeu.description || null, jeu.note, jeu.status, jeu.date_de_sortie, jeu.creer_par, id]);
}
async function getJeuParGenre(genre:string): Promise<IJeux[]> {
    const [rows] = await db.execute<RowDataPacket[]>('SELECT jeux.nom as nom_jeu,jeux.id as id_jeu FROM jeux inner join type_jeu_jeu on jeux.id = type_jeu_jeu.jeu inner join type_jeu on type_jeu_jeu.type_jeu = type_jeu.id WHERE type_jeu.nom = ? && jeux.status = 1',
         [genre]);
    return rows as IJeux[];
}
async function getJeuPardeveloppeur(developpeur:string): Promise<IJeux[]> {
    const [rows] = await db.execute<RowDataPacket[]>('SELECT jeux.nom as nom_jeu,jeux.id as id_jeu FROM jeux inner join developpeur_jeu on jeux.id = developpeur_jeu.jeu inner join developpeurs on developpeur_jeu.developpeur = developpeurs.id WHERE developpeurs.nom = ? && jeux.status = 1',
         [developpeur]);
    return rows as IJeux[];
}
async function getJeuParEditeur(editeur:string): Promise<IJeux[]> {
    const [rows] = await db.execute<RowDataPacket[]>('SELECT jeux.nom as nom_jeu,jeux.id as id_jeu FROM jeux inner join editeur_jeu on jeux.id = editeur_jeu.jeu inner join editeurs on editeur_jeu.editeur = editeurs.id WHERE editeurs.nom = ? && jeux.status = 1',
         [editeur]);
    return rows as IJeux[];
}
async function getJeuParplateforme(plateforme:string): Promise<IJeux[]> {
    const [rows] = await db.execute<RowDataPacket[]>('SELECT jeux.nom as nom_jeu,jeux.id as id_jeu FROM jeux inner join plateforme_jeu on jeux.id = plateforme_jeu.jeu inner join plateformes on plateforme_jeu.plateforme = plateformes.id WHERE plateformes.nom = ? && jeux.status = 1',
         [plateforme]);
    return rows as IJeux[];
}
async function updateNoteJeu(id: number, note: number): Promise<void> {
    await db.execute('UPDATE jeux SET note = ? WHERE id = ?', [note, id]);
}
async function updateStatusJeu(id: number, status: number): Promise<void> {
    await db.execute('UPDATE jeux SET status = ? WHERE id = ?', [status, id]);
}
async function deleteJeu(id: number): Promise<void> {
    await db.execute('DELETE FROM jeux WHERE id = ?', [id]);
}

export default{
    getToutJeux,
    getToutJeuxApprouves,
    getToutJeuxAttente,
    getJeuParId,
    ajoutJeu,
    updateJeu,
    getJeuParGenre,
    getJeuPardeveloppeur,
    getJeuParEditeur,
    getJeuParplateforme,
    updateNoteJeu,
    updateStatusJeu,
    deleteJeu
};