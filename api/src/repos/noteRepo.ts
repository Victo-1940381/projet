import db from "@src/config/db";
import { RowDataPacket } from "mysql2";
import { INote } from "@src/models/noteModel";

async function getToutNotes(): Promise<INote[]> {
    const [rows] = await db.query<RowDataPacket[]>('SELECT * FROM notes ORDER BY note DESC');
    return rows as INote[];
}
async function getNoteParId(id: number): Promise<INote | null> {
    const [rows] = await db.query<RowDataPacket[]>('SELECT * FROM notes WHERE id = ?', [id]);
    return rows.length > 0 ? (rows[0] as INote) : null;
}
async function ajoutNote(note: INote): Promise<void> {
    await db.execute('INSERT INTO notes (creer_par, jeu, note, description) VALUES (?, ?, ?, ?)',
        [note.creer_par, note.jeu, note.note, note.description || null]);
}
async function updateNote(id: number, note: INote): Promise<void> {
    await db.execute('UPDATE notes SET creer_par = ?, jeu = ?, note = ?, description = ? WHERE id = ?',
        [note.creer_par, note.jeu, note.note, note.description || null, id]);
}
async function deleteNote(id: number): Promise<void> {
    await db.execute('DELETE FROM notes WHERE id = ?', [id]);
}
async function getNoteParJeu(jeu: number): Promise<INote[]> {
    const [rows] = await db.query<RowDataPacket[]>('SELECT * FROM notes WHERE jeu = ?', [jeu]);
    return rows as INote[];
}
export default{
    getToutNotes,
    getNoteParId,
    ajoutNote,
    updateNote,
    deleteNote,
    getNoteParJeu
};