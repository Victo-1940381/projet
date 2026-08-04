import typeJeuService from "@src/services/typeJeuService";
import { Req, Res } from "./common/express-types";
import HttpStatusCodes from "@src/common/constants/HttpStatusCodes";
import { messageErreur } from "@src/common/utils/erreur";
import { ITypeJeu } from "@src/models/typeJeuModel";
import { validateTypeJeu } from "@src/middleware/validation";

async function getToutTypeJeux(_: Req, res: Res) {
    try {
        const typeJeux = await typeJeuService.getToutTypeJeux();
        res.status(HttpStatusCodes.OK).json({ typeJeux });
    } catch (e) {
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenue en allant chercher les données dans la base de données"
        });
    }
}

async function getTypeJeuParId(req: Req, res: Res) {
    try {
        const { id } = req.params;
        if (!/^\d+$/.test(id)) {
            res.status(HttpStatusCodes.BAD_REQUEST).json({
                erreur: "le id du type de jeu doit etre un nombre entier valide"
            });
            return;
        }
        const typeJeu = await typeJeuService.getTypeJeuParId(Number(id));
        if (!typeJeu) {
            res.status(HttpStatusCodes.NOT_FOUND).json({
                erreur: "le type de jeu existe pas"
            });
            return;
        }
        res.status(HttpStatusCodes.OK).json({ typeJeu });
    } catch (e) {
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenue en allant chercher les données"
        });
    }
}

async function ajoutTypeJeu(req: Req, res: Res) {
    try {
        const typeJeu = req.body as unknown as ITypeJeu;
        if (validateTypeJeu(typeJeu).isValid === false) {
            res.status(HttpStatusCodes.BAD_REQUEST).json({
                erreur: validateTypeJeu(typeJeu).errors
            });
            return;
        }
        await typeJeuService.ajoutTypeJeu(typeJeu);
        res.status(HttpStatusCodes.CREATED).json({ message: "le type de jeu a été ajouté" });
    } catch (e) {
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenue lors de l'ajout du type de jeu"
        });
    }
}

async function updateTypeJeu(req: Req, res: Res) {
    try {
        const { id } = req.params;
        if (!/^\d+$/.test(id)) {
            res.status(HttpStatusCodes.BAD_REQUEST).json({
                erreur: "le id du type de jeu doit etre un nombre entier valide"
            });
            return;
        }
        const typeJeu = req.body as unknown as ITypeJeu;
        if (validateTypeJeu(typeJeu).isValid === false) {
            res.status(HttpStatusCodes.BAD_REQUEST).json({
                erreur: validateTypeJeu(typeJeu).errors
            });
            return;
        }
        await typeJeuService.updateTypeJeu(Number(id), typeJeu);
        res.status(HttpStatusCodes.OK).json({ message: "le type de jeu a été mis à jour" });
    } catch (e: any) {
        if (e.message === messageErreur.TYPEJEU_INEXISTANT) {
            res.status(HttpStatusCodes.NOT_FOUND).json({
                erreur: "le type de jeu existe pas"
            });
            return;
        }
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenue lors de la mise à jour"
        });
    }
}

async function deleteTypeJeu(req: Req, res: Res) {
    try {
        const { id } = req.params;
        if (!/^\d+$/.test(id)) {
            res.status(HttpStatusCodes.BAD_REQUEST).json({
                erreur: "le id du type de jeu doit etre un nombre entier valide"
            });
            return;
        }
        await typeJeuService.deleteTypeJeu(Number(id));
        res.status(HttpStatusCodes.OK).json({ message: "le type de jeu a été supprimé" });
    } catch (e: any) {
        if (e.message === messageErreur.TYPEJEU_INEXISTANT) {
            res.status(HttpStatusCodes.NOT_FOUND).json({
                erreur: "le type de jeu existe pas"
            });
            return;
        }
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenue lors de la suppression"
        });
    }
}

export default {
    getToutTypeJeux,
    getTypeJeuParId,
    ajoutTypeJeu,
    updateTypeJeu,
    deleteTypeJeu
};