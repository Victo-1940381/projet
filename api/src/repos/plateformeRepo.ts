import db from "@src/config/db";
import { IPlateforme } from "@src/models/plateformeModel";
import { RowDataPacket } from "mysql2/promise";

async function getToutPlateformes(): Promise<IPlateforme[]> {
    const [rows] = await db.query<RowDataPacket[]>('SELECT * FROM plateformes ORDER BY nom ASC');
    return rows as IPlateforme[];
}
async function getPlateformeParId(id: number): Promise<IPlateforme | null> {
    const [rows] = await db.execute<RowDataPacket[]>('SELECT * FROM plateformes WHERE id = ?', [id]);
    return rows.length > 0 ? (rows[0] as IPlateforme) : null;
}
async function ajoutPlateforme(plateforme: IPlateforme): Promise<void> {
    await db.execute('INSERT INTO plateformes (nom) VALUES (?)',
        [plateforme.nom]);
}
async function updatePlateforme(id: number, plateforme: IPlateforme): Promise<void> {
    await db.execute('UPDATE plateformes SET nom = ? WHERE id = ?',
        [plateforme.nom, id]);
}
async function deletePlateforme(id: number): Promise<void> {
    await db.execute('DELETE FROM plateformes WHERE id = ?', [id]);
}
export default{
    getToutPlateformes,
    getPlateformeParId,
    ajoutPlateforme,
    updatePlateforme,
    deletePlateforme
};