import db from "@src/config/db";
import { IStatus } from "@src/models/statusModel";
import { RowDataPacket } from "mysql2";

async function getToutStatus(): Promise<IStatus[]> {
    const [rows] = await db.query<(RowDataPacket & IStatus)[]>('SELECT * FROM status ORDER BY nom ASC');
    return rows as IStatus[];
}
async function getStatusParId(id: number): Promise<IStatus | null> {
    const [rows] = await db.execute<(RowDataPacket & IStatus)[]>('SELECT * FROM status WHERE id = ?', [id]);
    return (rows as IStatus[]).length > 0 ? (rows as IStatus[])[0] : null;
}
async function ajoutStatus(status: IStatus): Promise<void> {
    await db.execute('INSERT INTO status (nom) VALUES (?)',
        [status.nom]);
}
async function updateStatus(id: number, status: IStatus): Promise<void> {
    await db.execute('UPDATE status SET nom = ? WHERE id = ?',
        [status.nom, id]);
}
async function deleteStatus(id: number): Promise<void> {
    await db.execute('DELETE FROM status WHERE id = ?', [id]);
}   
export default{
    getToutStatus,
    getStatusParId,
    ajoutStatus,
    updateStatus,
    deleteStatus
};