import developpeurService from "@src/services/developpeurService";
import { Req, Res } from "./common/express-types";
import HttpStatusCodes from "@src/common/constants/HttpStatusCodes";
import { messageErreur } from "@src/common/utils/erreur";
import { IDeveloppeur } from "@src/models/developpeurModel";
import { validateDeveloppeur } from "@src/middleware/validation";

interface IBodyUpdateStatus {
    status: number;
}

async function getToutDeveloppeurs(_: Req, res: Res) {
    try {
        const developpeurs = await developpeurService.getToutDeveloppeurs();
        res.status(HttpStatusCodes.OK).json({ developpeurs });
    } catch (e) {
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenue en allant chercher les données"
        });
    }
}

async function getToutDeveloppeursApprouves(_: Req, res: Res) {
    try {
        const developpeurs = await developpeurService.getToutDeveloppeursApprouves();
        res.status(HttpStatusCodes.OK).json({ developpeurs });
    } catch (e) {
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenue en allant chercher les données"
        });
    }
}

async function getToutDeveloppeursAttente(_: Req, res: Res) {
    try {
        const developpeurs = await developpeurService.getToutDeveloppeursAttente();
        res.status(HttpStatusCodes.OK).json({ developpeurs });
    } catch (e) {
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenue en allant chercher les données"
        });
    }
}

async function getDeveloppeurParId(req: Req, res: Res) {
    try {
        const { id } = req.params;
        if (!/^\d+$/.test(id)) {
            res.status(HttpStatusCodes.BAD_REQUEST).json({
                erreur: "le id du développeur doit être un nombre entier valide"
            });
            return;
        }
        const developpeur = await developpeurService.getDeveloppeurParId(Number(id));
        res.status(HttpStatusCodes.OK).json({ developpeur });
    } catch (e: any) {
        if (e.message === messageErreur.DEVELOPPEUR_INEXISTANTE) {
            res.status(HttpStatusCodes.NOT_FOUND).json({
                erreur: "le developpeur existe pas"
            });
            return;
        }
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenue en allant chercher les données"
        });
    }
}

async function getDeveloppeurParAnnee(req: Req, res: Res) {
    try {
        const { debut, fin } = req.query;
        if (typeof debut !== "string" || typeof fin !== "string" || !/^\d+$/.test(debut) || !/^\d+$/.test(fin)) {
            res.status(HttpStatusCodes.BAD_REQUEST).json({
                erreur: "les années de début et de fin doivent être des nombres entiers valides"
            });
            return;
        }
        const developpeurs = await developpeurService.getDeveloppeurParAnnee(Number(debut), Number(fin));
        res.status(HttpStatusCodes.OK).json({ developpeurs });
    } catch (e) {
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenue en allant chercher les données"
        });
    }
}

async function ajoutDeveloppeur(req: Req, res: Res) {
    try {
        const developpeur = req.body as unknown as IDeveloppeur;
        if (validateDeveloppeur(developpeur).isValid === false) {
            res.status(HttpStatusCodes.BAD_REQUEST).json({
                erreur: validateDeveloppeur(developpeur).errors
            });
            return;
        }
        await developpeurService.ajoutDeveloppeur(developpeur);
        res.status(HttpStatusCodes.CREATED).json({ message: "le développeur a été ajouté" });
    } catch (e) {
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenue lors de l'ajout du développeur"
        });
    }
}

async function updateDeveloppeur(req: Req, res: Res) {
    try {
        const { id } = req.params;
        const developpeur = req.body as unknown as IDeveloppeur;
        if (validateDeveloppeur(developpeur).isValid === false) {
            res.status(HttpStatusCodes.BAD_REQUEST).json({
                erreur: validateDeveloppeur(developpeur).errors
            });
            return;
        }
        if (!/^\d+$/.test(id)) {
            res.status(HttpStatusCodes.BAD_REQUEST).json({
                erreur: "le id du développeur doit être un nombre entier valide"
            });
            return;
        }
        await developpeurService.updateDeveloppeur(Number(id), developpeur);
        res.status(HttpStatusCodes.OK).json({ message: "le développeur a été mis à jour" });
    } catch (e: any) {
        if (e.message === messageErreur.DEVELOPPEUR_INEXISTANTE) {
            res.status(HttpStatusCodes.NOT_FOUND).json({
                erreur: "le developpeur existe pas"
            });
            return;
        }
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenue lors de la mise à jour du développeur"
        });
    }
}

async function updateStatusDeveloppeur(req: Req, res: Res) {
    try {
        const { id } = req.params;
        const status = req.body as unknown as IBodyUpdateStatus;
        if (!/^\d+$/.test(id)) {
            res.status(HttpStatusCodes.BAD_REQUEST).json({
                erreur: "le id du développeur doit être un nombre entier valide"
            });
            return;
        }
        if (!status.status || typeof status.status !== 'number') {
            res.status(HttpStatusCodes.BAD_REQUEST).json({
                erreur: "le id du status doit être un nombre entier valide et existant"
            });
            return;
        }

        await developpeurService.updateStatusDeveloppeur(Number(id), status.status);
        res.status(HttpStatusCodes.OK).json({ message: "le statut du développeur a été mis à jour" });
    } catch (e: any) {
        if (e.message === messageErreur.DEVELOPPEUR_INEXISTANTE) {
            res.status(HttpStatusCodes.NOT_FOUND).json({
                erreur: "le developpeur existe pas"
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

async function deleteDeveloppeur(req: Req, res: Res) {
    try {
        const { id } = req.params;
        if (!/^\d+$/.test(id)) {
            res.status(HttpStatusCodes.BAD_REQUEST).json({
                erreur: "le id du développeur doit être un nombre entier valide"
            });
            return;
        }
        await developpeurService.deleteDeveloppeur(Number(id));
        res.status(HttpStatusCodes.OK).json({ message: "le développeur a été supprimé" });
    } catch (e: any) {
        if (e.message === messageErreur.DEVELOPPEUR_INEXISTANTE) {
            res.status(HttpStatusCodes.NOT_FOUND).json({
                erreur: "le developpeur existe pas"
            });
            return;
        }
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenue lors de la suppression du développeur"
        });
    }
}

export default {
    getToutDeveloppeurs,
    getToutDeveloppeursApprouves,
    getToutDeveloppeursAttente,
    getDeveloppeurParId,
    getDeveloppeurParAnnee,
    ajoutDeveloppeur,
    updateDeveloppeur,
    updateStatusDeveloppeur,
    deleteDeveloppeur
};