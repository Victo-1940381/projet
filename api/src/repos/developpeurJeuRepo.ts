import db from "@src/config/db";
import { IDeveloppeurJeu } from "@src/models/developpeurJeuModel";
import { RowDataPacket } from "mysql2";

type DeveloppeurJeuData = IDeveloppeurJeu & RowDataPacket;

async function getToutDeveloppeursJeu(): Promise<IDeveloppeurJeu[]> {
    const [rows] = await db.query<DeveloppeurJeuData[]>('SELECT * FROM developpeur_jeu');
    return rows as IDeveloppeurJeu[];
}
async function getDeveloppeurJeuParJeu(jeu: number): Promise<IDeveloppeurJeu[]> {
    const [rows] = await db.execute<DeveloppeurJeuData[]>('SELECT developpeur FROM developpeur_jeu inner join developpeurs on developpeur_jeu.developpeur = developpeurs.id WHERE developpeur_jeu.jeu = ? and developpeurs.status = 1', [jeu]);
    return rows as IDeveloppeurJeu[];
}
async function getDeveloppeurJeuParDeveloppeur(developpeur: number): Promise<IDeveloppeurJeu[]> {
    const [rows] = await db.execute<DeveloppeurJeuData[]>('SELECT jeu FROM developpeur_jeu inner join jeux on developpeur_jeu.jeu = jeux.id WHERE developpeur_jeu.developpeur = ? and jeux.status = 1', [developpeur]);
    return rows as IDeveloppeurJeu[];
}
async function ajoutDeveloppeurJeu(developpeurJeu: IDeveloppeurJeu): Promise<void> {
    await db.execute('INSERT INTO developpeur_jeu (jeu, developpeur) VALUES (?, ?)',
        [developpeurJeu.jeu, developpeurJeu.developpeur]);
}
async function deleteUnDeveloppeurJeu(jeu: number, developpeur: number): Promise<void> {
    await db.execute('DELETE FROM developpeur_jeu WHERE jeu = ? AND developpeur = ?', [jeu, developpeur]);
}
async function deleteDeveloppeurJeuParJeu(jeu: number): Promise<void> {
    await db.execute('DELETE FROM developpeur_jeu WHERE jeu = ?', [jeu]);
}
async function deleteDeveloppeurJeuParDeveloppeur(developpeur: number): Promise<void> {
    await db.execute('DELETE FROM developpeur_jeu WHERE developpeur = ?', [developpeur]);
}
/*
async function updateDeveloppeurJeu(jeu: number, developpeur: number, newDeveloppeurJeu: IDeveloppeurJeu): Promise<void> {
    await db.execute('UPDATE developpeur_jeu SET jeu = ?, developpeur = ? WHERE jeu = ? AND developpeur = ?',
        [newDeveloppeurJeu.jeu, newDeveloppeurJeu.developpeur, jeu, developpeur]);
}*/
export default{
    getToutDeveloppeursJeu,
    getDeveloppeurJeuParJeu,
    getDeveloppeurJeuParDeveloppeur,
    ajoutDeveloppeurJeu,
    deleteUnDeveloppeurJeu,
    deleteDeveloppeurJeuParJeu,
    deleteDeveloppeurJeuParDeveloppeur,
    //updateDeveloppeurJeu
};