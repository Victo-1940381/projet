import plateformeJeuService from "@src/services/plateformeJeuService";
import { Req, Res } from "./common/express-types";
import HttpStatusCodes from "@src/common/constants/HttpStatusCodes";
import { messageErreur } from "@src/common/utils/erreur";
import { IPlateformeJeu } from "@src/models/plateformeJeuModel";
import { validatePlateformeJeu } from "@src/middleware/validation";

interface IBodyDeletePlateformeJeu {
    jeu: number;
    plateforme: number;
}

async function getToutPlateformeJeu(_: Req, res: Res) {
    try {
        const plateformeJeu = await plateformeJeuService.getToutPlateformeJeu();
        res.status(HttpStatusCodes.OK).json({ plateformeJeu });
    } catch (e) {
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenue en allant chercher les données dans la base de données"
        });
    }
}

async function getPlatformeJeuParJeu(req: Req, res: Res) {
    try {
        const { jeu } = req.params;
        if (!/^\d+$/.test(jeu)) {
            res.status(HttpStatusCodes.BAD_REQUEST).json({
                erreur: "le id du jeu doit etre un nombre entier valide"
            });
            return;
        }
        const jeuIdNumerique = Number(jeu);
        const plateformeJeu = await plateformeJeuService.getPlatformeJeuParJeu(jeuIdNumerique);
        res.status(HttpStatusCodes.OK).json({ plateformeJeu });
    } catch (e: any) {
        if (e.message === messageErreur.JEU_INEXISTANT || e.message === messageErreur.PLATEFORME_INEXISTANT) {
            res.status(HttpStatusCodes.NOT_FOUND).json({
                erreur: e.message
            });
            return;
        }
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenue en allant chercher les données"
        });
    }
}

async function getPlatformeJeuParPlateforme(req: Req, res: Res) {
    try {
        const { plateforme } = req.params;
        if (!/^\d+$/.test(plateforme)) {
            res.status(HttpStatusCodes.BAD_REQUEST).json({
                erreur: "le id de la plateforme doit etre un nombre entier valide"
            });
            return;
        }
        const plateformeIdNumerique = Number(plateforme);
        const plateformeJeu = await plateformeJeuService.getPlatformeJeuParPlateforme(plateformeIdNumerique);
        res.status(HttpStatusCodes.OK).json({ plateformeJeu });
    } catch (e: any) {
        if (e.message === messageErreur.PLATEFORME_INEXISTANT) {
            res.status(HttpStatusCodes.NOT_FOUND).json({
                erreur: "la plateforme n'existe pas"
            });
            return;
        }
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenue en allant chercher les données"
        });
    }
}

async function ajoutPlateformeJeu(req: Req, res: Res) {
    try {
        const plateformeJeu = req.body as unknown as IPlateformeJeu;
        if (validatePlateformeJeu(plateformeJeu).isValid === false) {
            res.status(HttpStatusCodes.BAD_REQUEST).json({
                erreur: validatePlateformeJeu(plateformeJeu).errors
            });
            return;
        }
        await plateformeJeuService.ajoutPlateformeJeu(plateformeJeu);
        res.status(HttpStatusCodes.CREATED).json({ message: "la plateforme jeu a été ajoutée" });
    } catch (e) {
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenue lors de l'ajout de la plateforme jeu"
        });
    }
}

async function deletePlateformeJeu(req: Req, res: Res) {
    try {
        const plateformeJeu = req.body as unknown as IPlateformeJeu;
        if (validatePlateformeJeu(plateformeJeu).isValid === false) {
            res.status(HttpStatusCodes.BAD_REQUEST).json({
                erreur: validatePlateformeJeu(plateformeJeu).errors
            });
            return;
        }
        await plateformeJeuService.deletePlateformeJeu(plateformeJeu.jeu, plateformeJeu.plateforme);
        res.status(HttpStatusCodes.OK).json({ message: "la plateforme jeu a été supprimée" });
    } catch (e: any) {
        if (e.message === messageErreur.PLATEFORME_INEXISTANT) {
            res.status(HttpStatusCodes.NOT_FOUND).json({
                erreur: "la plateforme existe pas"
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

async function deletePlateformeJeuParJeu(req: Req, res: Res) {
    try {
        const { jeu } = req.params;
        if (!/^\d+$/.test(jeu)) {
            res.status(HttpStatusCodes.BAD_REQUEST).json({
                erreur: "le id du jeu doit etre un nombre entier valide"
            });
            return;
        }
        const jeuIdNumerique = Number(jeu);
        await plateformeJeuService.deletePlateformeJeuParJeu(jeuIdNumerique);
        res.status(HttpStatusCodes.OK).json({ message: "les plateformes pour ce jeu ont été supprimées" });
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

async function deletePlateformeJeuParPlateforme(req: Req, res: Res) {
    try {
        const { plateforme } = req.params;
        if (!/^\d+$/.test(plateforme)) {
            res.status(HttpStatusCodes.BAD_REQUEST).json({
                erreur: "le id de la plateforme doit etre un nombre entier valide"
            });
            return;
        }
        const plateformeIdNumerique = Number(plateforme);
        await plateformeJeuService.deletePlateformeJeuParPlateforme(plateformeIdNumerique);
        res.status(HttpStatusCodes.OK).json({ message: "les jeux pour cette plateforme ont été supprimés" });
    } catch (e: any) {
        if (e.message === messageErreur.PLATEFORME_INEXISTANT) {
            res.status(HttpStatusCodes.NOT_FOUND).json({
                erreur: "la plateforme existe pas"
            });
            return;
        }
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenue en supprimant les données"
        });
    }
}

export default {
    getToutPlateformeJeu,
    getPlatformeJeuParJeu,
    getPlatformeJeuParPlateforme,
    ajoutPlateformeJeu,
    deletePlateformeJeu,
    deletePlateformeJeuParJeu,
    deletePlateformeJeuParPlateforme
};