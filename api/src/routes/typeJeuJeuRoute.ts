import typeJeuJeuService from "@src/services/typeJeuJeuService";
import { Req, Res } from "./common/express-types";
import HttpStatusCodes from "@src/common/constants/HttpStatusCodes";
import { messageErreur } from "@src/common/utils/erreur";
import { ITypeJeuJeu } from "@src/models/typeJeuJeuModel";
import { validateTypeJeuJeu } from "@src/middleware/validation";

interface IBodyDeleteTypeJeuJeu {
    jeu: number;
    typeJeu: number;
}

async function getToutTypeJeuJeu(_: Req, res: Res) {
    try {
        const typeJeuJeu = await typeJeuJeuService.getToutTypeJeuJeu();
        res.status(HttpStatusCodes.OK).json({ typeJeuJeu });
    } catch (e) {
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenue en allant chercher les données dans la base de données"
        });
    }
}

async function getTypeJeuParJeu(req: Req, res: Res) {
    try {
        const { jeu } = req.params;
        if (!/^\d+$/.test(jeu)) {
            res.status(HttpStatusCodes.BAD_REQUEST).json({
                erreur: "le id du jeu doit etre un nombre entier valide"
            });
            return;
        }
        const typeJeuJeu = await typeJeuJeuService.getTypeJeuParJeu(Number(jeu));
        res.status(HttpStatusCodes.OK).json({ typeJeuJeu });
    } catch (e: any) {
        if (e.message === messageErreur.JEU_INEXISTANT) {
            res.status(HttpStatusCodes.NOT_FOUND).json({
                erreur: "le jeu n'existe pas"
            });
            return;
        }
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenue en allant chercher les données"
        });
    }
}

async function getTypeJeuJeuParTypeJeu(req: Req, res: Res) {
    try {
        const { typeJeu } = req.params;
        if (!/^\d+$/.test(typeJeu)) {
            res.status(HttpStatusCodes.BAD_REQUEST).json({
                erreur: "le id du type de jeu doit etre un nombre entier valide"
            });
            return;
        }
        const typeJeuJeu = await typeJeuJeuService.getTypeJeuJeuParTypeJeu(Number(typeJeu));
        res.status(HttpStatusCodes.OK).json({ typeJeuJeu });
    } catch (e: any) {
        if (e.message === messageErreur.TYPEJEU_INEXISTANT) {
            res.status(HttpStatusCodes.NOT_FOUND).json({
                erreur: "le type de jeu existe pas"
            });
            return;
        }
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenue en allant chercher les données"
        });
    }
}

async function ajoutTypeJeuJeu(req: Req, res: Res) {
    try {
        const typeJeuJeu = req.body as unknown as ITypeJeuJeu;
        if (validateTypeJeuJeu(typeJeuJeu).isValid === false) {
            res.status(HttpStatusCodes.BAD_REQUEST).json({
                erreur: validateTypeJeuJeu(typeJeuJeu).errors
            });
            return;
        }
        await typeJeuJeuService.ajoutEditeurJeu(typeJeuJeu);
        res.status(HttpStatusCodes.CREATED).json({ message: "l'association type de jeu / jeu a été ajoutée" });
    } catch (e) {
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenue lors de l'ajout du type de jeu"
        });
    }
}

async function deleteUnTypeJeuJeu(req: Req, res: Res) {
    try {
        const typeJeuJeu = req.body as unknown as ITypeJeuJeu;
        if (validateTypeJeuJeu(typeJeuJeu).isValid === false) {
            res.status(HttpStatusCodes.BAD_REQUEST).json({
                erreur: validateTypeJeuJeu(typeJeuJeu).errors
            });
            return;
        }
        await typeJeuJeuService.deleteUnTypeJeuJeu(typeJeuJeu.jeu, typeJeuJeu.type_jeu);
        res.status(HttpStatusCodes.OK).json({ message: "l'association type de jeu / jeu a été supprimée" });
    } catch (e: any) {
        if (e.message === messageErreur.TYPEJEU_INEXISTANT) {
            res.status(HttpStatusCodes.NOT_FOUND).json({
                erreur: "le type de jeu existe pas"
            });
            return;
        }
        if (e.message === messageErreur.JEU_INEXISTANT) {
            res.status(HttpStatusCodes.NOT_FOUND).json({
                erreur: "le jeu existe pas"
            });
            return;
        }
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenue en supprimant les données"
        });
    }
}

async function deleteTypeJeuJeuParJeu(req: Req, res: Res) {
    try {
        const { jeu } = req.params;
        if (!/^\d+$/.test(jeu)) {
            res.status(HttpStatusCodes.BAD_REQUEST).json({
                erreur: "le id du jeu doit etre un nombre entier valide"
            });
            return;
        }
        await typeJeuJeuService.deleteTypeJeuJeuParJeu(Number(jeu));
        res.status(HttpStatusCodes.OK).json({ message: "les types de jeu pour ce jeu ont été supprimés" });
    } catch (e: any) {
        if (e.message === messageErreur.JEU_INEXISTANT) {
            res.status(HttpStatusCodes.NOT_FOUND).json({
                erreur: "le jeu existe pas"
            });
            return;
        }
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenue en supprimant les données"
        });
    }
}

async function deleteTypeJeuJeuParTypeJeu(req: Req, res: Res) {
    try {
        const { typeJeu } = req.params;
        if (!/^\d+$/.test(typeJeu)) {
            res.status(HttpStatusCodes.BAD_REQUEST).json({
                erreur: "le id du type de jeu doit etre un nombre entier valide"
            });
            return;
        }
        await typeJeuJeuService.deleteTypeJeuJeuParEditeur(Number(typeJeu));
        res.status(HttpStatusCodes.OK).json({ message: "les jeux associés à ce type de jeu ont été supprimés" });
    } catch (e: any) {
        if (e.message === messageErreur.TYPEJEU_INEXISTANT) {
            res.status(HttpStatusCodes.NOT_FOUND).json({
                erreur: "le type de jeu existe pas"
            });
            return;
        }
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenue en supprimant les données"
        });
    }
}

export default {
    getToutTypeJeuJeu,
    getTypeJeuParJeu,
    getTypeJeuJeuParTypeJeu,
    ajoutTypeJeuJeu,
    deleteUnTypeJeuJeu,
    deleteTypeJeuJeuParJeu,
    deleteTypeJeuJeuParTypeJeu
};