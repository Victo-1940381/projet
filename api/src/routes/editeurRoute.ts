import editeurService from "@src/services/editeurService";
import { Req, Res } from "./common/express-types";
import HttpStatusCodes from "@src/common/constants/HttpStatusCodes";
import { messageErreur } from "@src/common/utils/erreur";
import { IEditeur } from "@src/models/editeurModel";
import { validateEditeur } from "@src/middleware/validation";

interface IBodyUpdateStatutEditeur {
    status: number;
}

async function getToutEditeurs(_: Req, res: Res) {
    try {
        const editeurs = await editeurService.getToutEditeurs();
        res.status(HttpStatusCodes.OK).json({ editeurs });
    } catch (e) {
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenue en allant chercher les données"
        });
    }
}

async function getToutEditeursApprouves(_: Req, res: Res) {
    try {
        const editeurs = await editeurService.getToutEditeursApprouves();
        res.status(HttpStatusCodes.OK).json({ editeurs });
    } catch (e) {
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenue en allant chercher les données"
        });
    }
}

async function getToutEditeursAttente(_: Req, res: Res) {
    try {
        const editeurs = await editeurService.getToutEditeursAttente();
        res.status(HttpStatusCodes.OK).json({ editeurs });
    } catch (e) {
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenue en allant chercher les données"
        });
    }
}

async function getEditeurParId(req: Req, res: Res) {
    try {
        const { id } = req.params;
        if (!/^\d+$/.test(id)) {
            res.status(HttpStatusCodes.BAD_REQUEST).json({
                erreur: "le id de l'éditeur doit être un nombre entier valide"
            });
            return;
        }
        const editeur = await editeurService.getEditeurParId(Number(id));
        res.status(HttpStatusCodes.OK).json({ editeur });
    } catch (e: any) {
        if (e.message === messageErreur.EDITEUR_INEXISTANT) {
            res.status(HttpStatusCodes.NOT_FOUND).json({
                erreur: "l'editeur existe pas"
            });
            return;
        }
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenue en allant chercher les données"
        });
    }
}

async function getEditeurParAnnee(req: Req, res: Res) {
    try {
        const { debut, fin } = req.query;
        if (typeof debut !== "string" || typeof fin !== "string" || !/^\d+$/.test(debut) || !/^\d+$/.test(fin)) {
            res.status(HttpStatusCodes.BAD_REQUEST).json({
                erreur: "les années de début et de fin doivent être des nombres entiers valides"
            });
            return;
        }
        const editeurs = await editeurService.getEditeurParAnnee(Number(debut), Number(fin));
        res.status(HttpStatusCodes.OK).json({ editeurs });
    } catch (e) {
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenue en allant chercher les données"
        });
    }
}

async function ajoutEditeur(req: Req, res: Res) {
    try {
        const editeur = req.body as unknown as IEditeur;
        if (validateEditeur(editeur).isValid === false) {
            res.status(HttpStatusCodes.BAD_REQUEST).json({
                erreur: validateEditeur(editeur).errors
            });
            return;
        }
        await editeurService.ajoutEditeur(editeur);
        res.status(HttpStatusCodes.CREATED).json({ message: "l'éditeur a été ajouté" });
    } catch (e) {
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenue lors de l'ajout de l'éditeur"
        });
    }
}

async function updateEditeur(req: Req, res: Res) {
    try {
        const { id } = req.params;
        const editeur = req.body as unknown as IEditeur;
        if (validateEditeur(editeur).isValid === false) {
            res.status(HttpStatusCodes.BAD_REQUEST).json({
                erreur: validateEditeur(editeur).errors
            });
            return;
        }
        if (!/^\d+$/.test(id)) {
            res.status(HttpStatusCodes.BAD_REQUEST).json({
                erreur: "le id de l'éditeur doit être un nombre entier valide"
            });
            return;
        }
        await editeurService.updateEditeur(Number(id), editeur);
        res.status(HttpStatusCodes.OK).json({ message: "l'éditeur a été mis à jour" });
    } catch (e: any) {
        if (e.message === messageErreur.EDITEUR_INEXISTANT) {
            res.status(HttpStatusCodes.NOT_FOUND).json({
                erreur: "l'editeur existe pas"
            });
            return;
        }
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenue lors de la mise à jour de l'éditeur"
        });
    }
}

async function updateStatusEditeur(req: Req, res: Res) {
    try {
        const { id } = req.params;
        const status = req.body as unknown as IBodyUpdateStatutEditeur;
        if (!status.status || typeof status.status !== 'number') {
            res.status(HttpStatusCodes.BAD_REQUEST).json({
                erreur: "le id du status doit être un nombre entier valide et existant"
            });
            return;
        }
        if (!/^\d+$/.test(id)) {
            res.status(HttpStatusCodes.BAD_REQUEST).json({
                erreur: "le id de l'éditeur doit être un nombre entier valide"
            });
            return;
        }
        await editeurService.updateStatusEditeur(Number(id), status.status);
        res.status(HttpStatusCodes.OK).json({ message: "le statut de l'éditeur a été mis à jour" });
    } catch (e: any) {
        if (e.message === messageErreur.EDITEUR_INEXISTANT) {
            res.status(HttpStatusCodes.NOT_FOUND).json({
                erreur: "l'editeur existe pas"
            });
            return;
        }
        if (e.message === messageErreur.STATUS_INEXISTANT) {
            res.status(HttpStatusCodes.NOT_FOUND).json({
                erreur: "le status existe pas"
            });
            return;
        }
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenue lors de la mise à jour du statut"
        });
    }
}

async function deleteEditeur(req: Req, res: Res) {
    try {
        const { id } = req.params;
        if (!/^\d+$/.test(id)) {
            res.status(HttpStatusCodes.BAD_REQUEST).json({
                erreur: "le id de l'éditeur doit être un nombre entier valide"
            });
            return;
        }
        await editeurService.deleteEditeur(Number(id));
        res.status(HttpStatusCodes.OK).json({ message: "l'éditeur a été supprimé" });
    } catch (e: any) {
        if (e.message === messageErreur.EDITEUR_INEXISTANT) {
            res.status(HttpStatusCodes.NOT_FOUND).json({
                erreur: "l'editeur existe pas"
            });
            return;
        }
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenue lors de la suppression de l'éditeur"
        });
    }
}

export default {
    getToutEditeurs,
    getToutEditeursApprouves,
    getToutEditeursAttente,
    getEditeurParId,
    getEditeurParAnnee,
    ajoutEditeur,
    updateEditeur,
    updateStatusEditeur,
    deleteEditeur
};