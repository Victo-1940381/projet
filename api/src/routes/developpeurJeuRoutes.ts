import developpeurJeuService from "@src/services/developpeurJeuService";
import { Req, Res } from "./common/express-types";
import HttpStatusCodes from "@src/common/constants/HttpStatusCodes";
import { messageErreur } from "@src/common/utils/erreur";
import { IDeveloppeurJeu } from "@src/models/developpeurJeuModel";
import { validateDeveloppeur, validateDeveloppeurJeu } from "@src/middleware/validation";

interface IBodyDeteleUnDeveloppeurJeu {
    jeu: number;
    developpeur: number;
}

async function getToutDeveloppeurJeu(_: Req, res: Res) {
    try {
        const developpeurJeu = await developpeurJeuService.getToutDeveloppeurJeu();
        res.status(HttpStatusCodes.OK).json({ developpeurJeu });
    } catch (e) {
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenu en allant chercher les données dans la base de donnée"
        });
    }
}

async function getDeveloppeurJeuParJeu(req: Req, res: Res) {
    try {
        const { jeu } = req.params;
        if (!/^\d+$/.test(jeu)) {
            res.status(HttpStatusCodes.BAD_REQUEST).json({
                erreur: "le id du jeu doit etre un nombre entier valide"
            });
            return;
        }
        const jeuIdNumerique = Number(jeu);
        const developpeurJeu = await developpeurJeuService.getDeveloppeurJeuParJeu(jeuIdNumerique);
        res.status(HttpStatusCodes.OK).json({ developpeurJeu });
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

async function getDeveloppeurJeuParDeveloppeur(req: Req, res: Res) {
    try {
        const { developpeur } = req.params;
        if (!/^\d+$/.test(developpeur)) {
            res.status(HttpStatusCodes.BAD_REQUEST).json({
                erreur: "le id du developpeur doit etre un nombre entier valide"
            });
            return;
        }
        const DevIdNumerique = Number(developpeur);
        const developpeurJeu = await developpeurJeuService.getDeveloppeurJeuParDeveloppeur(DevIdNumerique);
        res.status(HttpStatusCodes.OK).json({ developpeurJeu });
    } catch (e: any) {
        if (e.message === messageErreur.DEVELOPPEUR_INEXISTANTE) {
            res.status(HttpStatusCodes.NOT_FOUND).json({
                erreur: "le developpeur n'existe pas"
            });
            return;
        }
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenu en allant chercher les données"
        });
    }
}

async function ajoutDeveloppeurJeu(req: Req, res: Res) {
    try {
        const developpeur = req.body as unknown as IDeveloppeurJeu;
        if (validateDeveloppeurJeu(developpeur).isValid === false) {
            res.status(HttpStatusCodes.BAD_REQUEST).json({
                erreur: validateDeveloppeurJeu(developpeur).errors
            });
            return;
        }
        await developpeurJeuService.ajoutDeveloppeurJeu(developpeur);
        res.status(HttpStatusCodes.CREATED).json({ message: "le developpeur jeu a été ajouté" });
    } catch (e) {
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenue lors de l'ajout du développeur jeu"
        });
    }
}

async function deleteUnDeveloppeurJeu(req: Req, res: Res) {
    try {
        const deletebody = req.body as unknown as IDeveloppeurJeu;
        if (validateDeveloppeurJeu(deletebody).isValid === false) {
            res.status(HttpStatusCodes.BAD_REQUEST).json({
                erreur: validateDeveloppeurJeu(deletebody).errors
            });
            return;
        }
        await developpeurJeuService.deleteUnDeveloppeurJeu(deletebody.jeu, deletebody.developpeur);
        res.status(HttpStatusCodes.OK).json({ message: "le jeu a ete supprimée" });
    } catch (e: any) {
        if (e.message === messageErreur.DEVELOPPEUR_INEXISTANTE) {
            res.status(HttpStatusCodes.NOT_FOUND).json({
                erreur: "le developpeur existe pas"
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
            erreur: "une erreur est survenu en allant chercher les donnée"
        });
    }
}

async function deleteDeveloppeurJeuParJeu(req: Req, res: Res) {
    try {
        const { jeu } = req.params;
        if (!/^\d+$/.test(jeu)) {
            res.status(HttpStatusCodes.BAD_REQUEST).json({
                erreur: "le id du jeu doit etre un nombre entier valide"
            });
            return;
        }
        const jeuIdNumerique = Number(jeu);
        await developpeurJeuService.deleteDeveloppeurJeuParJeu(jeuIdNumerique);
        res.status(HttpStatusCodes.OK).json({ message: "les développeurs associés à ce jeu ont été supprimés" });
    } catch (e: any) {
        if (e.message === messageErreur.JEU_INEXISTANT) {
            res.status(HttpStatusCodes.NOT_FOUND).json({
                erreur: "le jeu existe pas"
            });
            return;
        }
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenu en allant chercher les donnée"
        });
    }
}

async function deleteDeveloppeurJeuParDeveloppeur(req: Req, res: Res) {
    try {
        const { developpeur } = req.params;
        if (!/^\d+$/.test(developpeur)) {
            res.status(HttpStatusCodes.BAD_REQUEST).json({
                erreur: "le id du developpeur doit etre un nombre entier valide"
            });
            return;
        }
        const devIdNumerique = Number(developpeur);
        await developpeurJeuService.deleteDeveloppeurJeuParDeveloppeur(devIdNumerique);
        res.status(HttpStatusCodes.OK).json({ message: "les jeux associés à ce développeur ont été supprimés" });
    } catch (e: any) {
        if (e.message === messageErreur.DEVELOPPEUR_INEXISTANTE) {
            res.status(HttpStatusCodes.NOT_FOUND).json({
                erreur: "le developpeur existe pas"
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
            erreur: "une erreur est survenu en allant chercher les donnée"
        });
    }
}

export default {
    getToutDeveloppeurJeu,
    getDeveloppeurJeuParDeveloppeur,
    getDeveloppeurJeuParJeu,
    ajoutDeveloppeurJeu,
    deleteDeveloppeurJeuParJeu,
    deleteDeveloppeurJeuParDeveloppeur,
    deleteUnDeveloppeurJeu
};