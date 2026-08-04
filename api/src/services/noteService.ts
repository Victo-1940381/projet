import { INote } from "@src/models/noteModel";
import noteRepo from "@src/repos/noteRepo";
import jeuRepo from "@src/repos/jeuRepo";
import { messageErreur } from "@src/common/utils/erreur";

/**
 * Fonction interne pour recalculer la note moyenne d'un jeu
 */
async function recalculerMoyenneJeu(idJeu: number): Promise<void> {
    const notes = await noteRepo.getNoteParJeu(idJeu);

    if (notes.length === 0) {
        await jeuRepo.updateNoteJeu(idJeu, 0);
        return;
    }

    const somme = notes.reduce((acc, current) => acc + Number(current.note), 0);
    const moyenne = parseFloat((somme / notes.length).toFixed(1));

    await jeuRepo.updateNoteJeu(idJeu, moyenne);
}

function getToutNotes(): Promise<INote[]> {
    return noteRepo.getToutNotes();
}

async function getNoteParId(id: number): Promise<INote | null> {
    const verif = await noteRepo.getNoteParId(id);
    if (!verif) {
        throw new Error(messageErreur.NOTE_INEXISTANTE);
    }
    return noteRepo.getNoteParId(id);
}

function getNoteParJeu(jeu: number): Promise<INote[]> {
    return noteRepo.getNoteParJeu(jeu);
}

async function ajoutNote(note: INote): Promise<void> {
    await noteRepo.ajoutNote(note);
    await recalculerMoyenneJeu(note.jeu);
}

async function updateNote(id: number, note: INote): Promise<void> {
    const verif = await noteRepo.getNoteParId(id);
    if (!verif) {
        throw new Error(messageErreur.NOTE_INEXISTANTE);
    }
    await noteRepo.updateNote(id, note);
    await recalculerMoyenneJeu(note.jeu);
}

async function deleteNote(id: number): Promise<void> {
    const noteExistante = await noteRepo.getNoteParId(id);
    if (!noteExistante) {
        throw new Error(messageErreur.NOTE_INEXISTANTE);
    }
    await noteRepo.deleteNote(id);
    await recalculerMoyenneJeu(noteExistante.jeu);
}

export default {
    getToutNotes,
    getNoteParId,
    getNoteParJeu,
    ajoutNote,
    updateNote,
    deleteNote
};