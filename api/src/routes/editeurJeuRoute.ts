import editeurJeuService from "@src/services/editeurJeuService";
import { Req, Res } from "./common/express-types";
import HttpStatusCodes from "@src/common/constants/HttpStatusCodes";
import { messageErreur } from "@src/common/utils/erreur";
import { IEditeurJeu } from "@src/models/editeurJeuModel";
import { validateEditeurJeu } from "@src/middleware/validation";

interface IBodyDeleteEditeurJeu {
    jeu: number;
    editeur: number;
}

async function getToutEditeurJeu(_: Req, res: Res) {
    try {
        const editeurJeu = await editeurJeuService.getToutEditeurJeu();
        res.status(HttpStatusCodes.OK).json({ editeurJeu });
    } catch (e) {
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenu en allant chercher les données dans la base de donnée"
        });
    }
}

async function getEditeurJeuParJeu(req: Req, res: Res) {
    try {
        const { jeu } = req.params;
        if (!/^\d+$/.test(jeu)) {
            res.status(HttpStatusCodes.BAD_REQUEST).json({
                erreur: "le id du jeu doit etre un nombre entier valide"
            });
            return;
        }
        const editeurJeu = await editeurJeuService.getEditeurJeuParJeu(Number(jeu));
        res.status(HttpStatusCodes.OK).json({ editeurJeu });
    } catch (e: any) {
        if (e.message === messageErreur.JEU_INEXISTANT) {
            res.status(HttpStatusCodes.NOT_FOUND).json({
                erreur: "le jeu n'existe pas"
            });
            return;
        }
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenu en allant chercher les données"
        });
    }
}

async function getEditeurJeuParEditeur(req: Req, res: Res) {
    try {
        const { editeur } = req.params;
        if (!/^\d+$/.test(editeur)) {
            res.status(HttpStatusCodes.BAD_REQUEST).json({
                erreur: "le id de l'éditeur doit être un nombre entier valide"
            });
            return;
        }
        const editeurJeu = await editeurJeuService.getEditeurJeuParEditeur(Number(editeur));
        res.status(HttpStatusCodes.OK).json({ editeurJeu });
    } catch (e: any) {
        if (e.message === messageErreur.EDITEUR_INEXISTANT) {
            res.status(HttpStatusCodes.NOT_FOUND).json({
                erreur: "l'editeur existe pas"
            });
            return;
        }
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenu en allant chercher les données"
        });
    }
}

async function ajoutEditeurJeu(req: Req, res: Res) {
    try {
        const editeurJeu = req.body as unknown as IEditeurJeu;
        if (validateEditeurJeu(editeurJeu).isValid === false) {
            res.status(HttpStatusCodes.BAD_REQUEST).json({
                erreur: validateEditeurJeu(editeurJeu).errors
            });
            return;
        }
        await editeurJeuService.ajoutEditeurJeu(editeurJeu);
        res.status(HttpStatusCodes.CREATED).json({ message: "l'éditeur jeu a été ajouté" });
    } catch (e) {
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenue lors de l'ajout"
        });
    }
}

async function deleteUnEditeurJeu(req: Req, res: Res) {
    try {
        const bodyDelete = req.body as unknown as IEditeurJeu;
        if (validateEditeurJeu(bodyDelete).isValid === false) {
            res.status(HttpStatusCodes.BAD_REQUEST).json({
                erreur: validateEditeurJeu(bodyDelete).errors
            });
            return;
        }
        await editeurJeuService.deleteUnEditeurJeu(bodyDelete.jeu, bodyDelete.editeur);
        res.status(HttpStatusCodes.OK).json({ message: "l'éditeur jeu a été supprimé" });
    } catch (e: any) {
        if (e.message === messageErreur.JEU_INEXISTANT) {
            res.status(HttpStatusCodes.NOT_FOUND).json({
                erreur: "le jeu existe pas"
            });
            return;
        }
        if (e.message === messageErreur.EDITEUR_INEXISTANT) {
            res.status(HttpStatusCodes.NOT_FOUND).json({
                erreur: "l'editeur existe pas"
            });
            return;
        }
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenue lors de la suppression"
        });
    }
}

async function deleteEditeurJeuParJeu(req: Req, res: Res) {
    try {
        const { jeu } = req.params;
        if (!/^\d+$/.test(jeu)) {
            res.status(HttpStatusCodes.BAD_REQUEST).json({
                erreur: "le id du jeu doit etre un nombre entier valide"
            });
            return;
        }
        await editeurJeuService.deleteEditeurJeuParJeu(Number(jeu));
        res.status(HttpStatusCodes.OK).json({ message: "les éditeurs associés à ce jeu ont été supprimés" });
    } catch (e: any) {
        if (e.message === messageErreur.JEU_INEXISTANT) {
            res.status(HttpStatusCodes.NOT_FOUND).json({
                erreur: "le jeu existe pas"
            });
            return;
        }
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenue lors de la suppression"
        });
    }
}

async function deleteEditeurJeuParEditeur(req: Req, res: Res) {
    try {
        const { editeur } = req.params;
        if (!/^\d+$/.test(editeur)) {
            res.status(HttpStatusCodes.BAD_REQUEST).json({
                erreur: "le id de l'éditeur doit être un nombre entier valide"
            });
            return;
        }
        await editeurJeuService.deleteEditeurJeuParEditeur(Number(editeur));
        res.status(HttpStatusCodes.OK).json({ message: "les jeux associés à cet éditeur ont été supprimés" });
    } catch (e: any) {
        if (e.message === messageErreur.EDITEUR_INEXISTANT) {
            res.status(HttpStatusCodes.NOT_FOUND).json({
                erreur: "l'editeur existe pas"
            });
            return;
        }
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenue lors de la suppression"
        });
    }
}

export default {
    getToutEditeurJeu,
    getEditeurJeuParJeu,
    getEditeurJeuParEditeur,
    ajoutEditeurJeu,
    deleteUnEditeurJeu,
    deleteEditeurJeuParJeu,
    deleteEditeurJeuParEditeur
};