import noteService from "@src/services/noteService";
import { Req, Res } from "./common/express-types";
import HttpStatusCodes from "@src/common/constants/HttpStatusCodes";
import { messageErreur } from "@src/common/utils/erreur";
import { INote } from "@src/models/noteModel";
import { validateNote } from "@src/middleware/validation";

async function getToutNotes(_: Req, res: Res) {
    try {
        const notes = await noteService.getToutNotes();
        res.status(HttpStatusCodes.OK).json({ notes });
    } catch (e) {
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenue en allant chercher les données"
        });
    }
}

async function getNoteParId(req: Req, res: Res) {
    try {
        const { id } = req.params;
        if (!/^\d+$/.test(id)) {
            res.status(HttpStatusCodes.BAD_REQUEST).json({
                erreur: "le id de la note doit être un nombre entier valide"
            });
            return;
        }
        const note = await noteService.getNoteParId(Number(id));
        res.status(HttpStatusCodes.OK).json({ note });
    } catch (e: any) {
        if (e.message === messageErreur.NOTE_INEXISTANTE) {
            res.status(HttpStatusCodes.NOT_FOUND).json({
                erreur: "La note existe pas"
            });
            return;
        }
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenue en allant chercher les données"
        });
    }
}

async function getNoteParJeu(req: Req, res: Res) {
    try {
        const { jeu } = req.params;
        if (!/^\d+$/.test(jeu)) {
            res.status(HttpStatusCodes.BAD_REQUEST).json({
                erreur: "le id du jeu doit etre un nombre entier valide"
            });
            return;
        }
        const notes = await noteService.getNoteParJeu(Number(jeu));
        res.status(HttpStatusCodes.OK).json({ notes });
    } catch (e) {
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenue en allant chercher les données"
        });
    }
}

async function ajoutNote(req: Req, res: Res) {
    try {
        const note = req.body as unknown as INote;
        if (validateNote(note).isValid === false) {
            res.status(HttpStatusCodes.BAD_REQUEST).json({
                erreur: validateNote(note).errors
            });
            return;
        }
        await noteService.ajoutNote(note);
        res.status(HttpStatusCodes.CREATED).json({ message: "la note a été ajoutée" });
    } catch (e) {
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenue lors de l'ajout de la note"
        });
    }
}

async function updateNote(req: Req, res: Res) {
    try {
        const { id } = req.params;
        const note = req.body as unknown as INote;
        if (!/^\d+$/.test(id)) {
            res.status(HttpStatusCodes.BAD_REQUEST).json({
                erreur: "le id de la note doit être un nombre entier valide"
            });
            return;
        }
        if (validateNote(note).isValid === false) {
            res.status(HttpStatusCodes.BAD_REQUEST).json({
                erreur: validateNote(note).errors
            });
            return;
        }
        await noteService.updateNote(Number(id), note);
        res.status(HttpStatusCodes.OK).json({ message: "la note a été mise à jour" });
    } catch (e: any) {
        if (e.message === messageErreur.NOTE_INEXISTANTE) {
            res.status(HttpStatusCodes.NOT_FOUND).json({
                erreur: "La note existe pas"
            });
            return;
        }
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenue lors de la mise à jour de la note"
        });
    }
}

async function deleteNote(req: Req, res: Res) {
    try {
        const { id } = req.params;
        if (!/^\d+$/.test(id)) {
            res.status(HttpStatusCodes.BAD_REQUEST).json({
                erreur: "le id de la note doit être un nombre entier valide"
            });
            return;
        }
        await noteService.deleteNote(Number(id));
        res.status(HttpStatusCodes.OK).json({ message: "la note a été supprimée" });
    } catch (e: any) {
        if (e.message === messageErreur.NOTE_INEXISTANTE) {
            res.status(HttpStatusCodes.NOT_FOUND).json({
                erreur: "La note existe pas"
            });
            return;
        }
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenue lors de la suppression de la note"
        });
    }
}

export default {
    getToutNotes,
    getNoteParId,
    getNoteParJeu,
    ajoutNote,
    updateNote,
    deleteNote
};