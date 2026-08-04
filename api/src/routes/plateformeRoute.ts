import plateformeService from "@src/services/plateformeService";
import { Req, Res } from "./common/express-types";
import HttpStatusCodes from "@src/common/constants/HttpStatusCodes";
import { messageErreur } from "@src/common/utils/erreur";
import { IPlateforme } from "@src/models/plateformeModel";
import { validatePlateforme } from "@src/middleware/validation";

async function getToutPlateformes(_: Req, res: Res) {
    try {
        const plateformes = await plateformeService.getToutplateformes();
        res.status(HttpStatusCodes.OK).json({ plateformes });
    } catch (e) {
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenue en allant chercher les données dans la base de données"
        });
    }
}

async function getPlateformeParId(req: Req, res: Res) {
    try {
        const { id } = req.params;
        if (!/^\d+$/.test(id)) {
            res.status(HttpStatusCodes.BAD_REQUEST).json({
                erreur: "le id de la plateforme doit etre un nombre entier valide"
            });
            return;
        }
        const plateforme = await plateformeService.getPlateformeParId(Number(id));
        if (!plateforme) {
            res.status(HttpStatusCodes.NOT_FOUND).json({
                erreur: "la plateforme existe pas"
            });
            return;
        }
        res.status(HttpStatusCodes.OK).json({ plateforme });
    } catch (e) {
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenue en allant chercher les données"
        });
    }
}

async function ajoutPlateforme(req: Req, res: Res) {
    try {
        const plateforme = req.body as unknown as IPlateforme;
        if (validatePlateforme(plateforme).isValid === false) {
            res.status(HttpStatusCodes.BAD_REQUEST).json({
                erreur: validatePlateforme(plateforme).errors
            });
            return;
        }
        await plateformeService.ajoutPlateforme(plateforme);
        res.status(HttpStatusCodes.CREATED).json({ message: "la plateforme a été ajoutée" });
    } catch (e) {
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenue lors de l'ajout de la plateforme"
        });
    }
}

async function updatePlateforme(req: Req, res: Res) {
    try {
        const { id } = req.params;
        if (!/^\d+$/.test(id)) {
            res.status(HttpStatusCodes.BAD_REQUEST).json({
                erreur: "le id de la plateforme doit etre un nombre entier valide"
            });
            return;
        }
        const plateforme = req.body as unknown as IPlateforme;
        if (validatePlateforme(plateforme).isValid === false) {
            res.status(HttpStatusCodes.BAD_REQUEST).json({
                erreur: validatePlateforme(plateforme).errors
            });
            return;
        }
        await plateformeService.updatePlateforme(Number(id), plateforme);
        res.status(HttpStatusCodes.OK).json({ message: "la plateforme a été mise à jour" });
    } catch (e: any) {
        if (e.message === messageErreur.PLATEFORME_INEXISTANT) {
            res.status(HttpStatusCodes.NOT_FOUND).json({
                erreur: "la plateforme existe pas"
            });
            return;
        }
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenue lors de la mise à jour"
        });
    }
}

async function deletePlateforme(req: Req, res: Res) {
    try {
        const { id } = req.params;
        if (!/^\d+$/.test(id)) {
            res.status(HttpStatusCodes.BAD_REQUEST).json({
                erreur: "le id de la plateforme doit etre un nombre entier valide"
            });
            return;
        }
        await plateformeService.deletePlateforme(Number(id));
        res.status(HttpStatusCodes.OK).json({ message: "la plateforme a été supprimée" });
    } catch (e: any) {
        if (e.message === messageErreur.PLATEFORME_INEXISTANT) {
            res.status(HttpStatusCodes.NOT_FOUND).json({
                erreur: "la plateforme existe pas"
            });
            return;
        }
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenue lors de la suppression"
        });
    }
}

export default {
    getToutPlateformes,
    getPlateformeParId,
    ajoutPlateforme,
    updatePlateforme,
    deletePlateforme
};