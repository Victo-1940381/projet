import db from "@src/config/db";
import { IPlateformeJeu } from "@src/models/plateformeJeuModel";
import { RowDataPacket } from 'mysql2';

async function getToutPlateformeJeu(): Promise<IPlateformeJeu[]> {
    const [rows] = await db.query<(RowDataPacket & IPlateformeJeu)[]>('SELECT * FROM plateforme_jeu');
    return rows as IPlateformeJeu[];
}
async function getPlatformeJeuParJeu(jeu: number): Promise<IPlateformeJeu[]> {
    const [rows] = await db.execute<(RowDataPacket & IPlateformeJeu)[]>('SELECT plateforme FROM plateforme_jeu WHERE jeu = ?', [jeu]);
    return rows as IPlateformeJeu[];
}
async function getPlatformeJeuParPlateforme(plateforme: number): Promise<IPlateformeJeu[]> {
    const [rows] = await db.execute<(RowDataPacket & IPlateformeJeu)[]>('SELECT jeu FROM plateforme_jeu WHERE plateforme = ?', [plateforme]);
    return rows as IPlateformeJeu[];
}
async function ajoutPlateformeJeu(plateformeJeu: IPlateformeJeu): Promise<void> {
    await db.execute('INSERT INTO plateforme_jeu (jeu, plateforme) VALUES (?, ?)',
        [plateformeJeu.jeu, plateformeJeu.plateforme]);
}
async function deletePlateformeJeu(jeu: number, plateforme: number): Promise<void> {
    await db.execute('DELETE FROM plateforme_jeu WHERE jeu = ? AND plateforme = ?', [jeu, plateforme]);
}
async function deletePlateformeJeuParJeu(jeu: number): Promise<void> {
    await db.execute('DELETE FROM plateforme_jeu WHERE jeu = ?', [jeu]);
}
async function deletePlateformeJeuParPlateforme(plateforme: number): Promise<void> {
    await db.execute('DELETE FROM plateforme_jeu WHERE plateforme = ?', [plateforme]);
}
export default{
    getToutPlateformeJeu,
    getPlatformeJeuParJeu,
    getPlatformeJeuParPlateforme,
    ajoutPlateformeJeu,
    deletePlateformeJeu,
    deletePlateformeJeuParJeu,
    deletePlateformeJeuParPlateforme
};