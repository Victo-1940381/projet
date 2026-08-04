import statusService from "@src/services/statusService";
import { Req, Res } from "./common/express-types";
import HttpStatusCodes from "@src/common/constants/HttpStatusCodes";
import { messageErreur } from "@src/common/utils/erreur";
import { IStatus } from "@src/models/statusModel";
import { validateStatus } from "@src/middleware/validation";

async function getToutStatus(_: Req, res: Res) {
    try {
        const status = await statusService.getToutStatus();
        res.status(HttpStatusCodes.OK).json({ status });
    } catch (e) {
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenue en allant chercher les données dans la base de données"
        });
    }
}

async function getStatusParId(req: Req, res: Res) {
    try {
        const { id } = req.params;
        if (!/^\d+$/.test(id)) {
            res.status(HttpStatusCodes.BAD_REQUEST).json({
                erreur: "le id du status doit etre un nombre entier valide"
            });
            return;
        }
        const status = await statusService.getStatusParId(Number(id));
        if (!status) {
            res.status(HttpStatusCodes.NOT_FOUND).json({
                erreur: "le status existe pas"
            });
            return;
        }
        res.status(HttpStatusCodes.OK).json({ status });
    } catch (e) {
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenue en allant chercher les données"
        });
    }
}

async function ajoutStatus(req: Req, res: Res) {
    try {
        const status = req.body as unknown as IStatus;
        if (validateStatus(status).isValid === false) {
            res.status(HttpStatusCodes.BAD_REQUEST).json({
                erreur: validateStatus(status).errors
            });
            return;
        }
        await statusService.ajoutStatus(status);
        res.status(HttpStatusCodes.CREATED).json({ message: "le status a été ajouté" });
    } catch (e) {
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenue lors de l'ajout du status"
        });
    }
}

async function updateStatus(req: Req, res: Res) {
    try {
        const { id } = req.params;
        if (!/^\d+$/.test(id)) {
            res.status(HttpStatusCodes.BAD_REQUEST).json({
                erreur: "le id du status doit etre un nombre entier valide"
            });
            return;
        }
        const status = req.body as unknown as IStatus;
        if (validateStatus(status).isValid === false) {
            res.status(HttpStatusCodes.BAD_REQUEST).json({
                erreur: validateStatus(status).errors
            });
            return;
        }
        await statusService.updateStatus(Number(id), status);
        res.status(HttpStatusCodes.OK).json({ message: "le status a été mis à jour" });
    } catch (e: any) {
        if (e.message === messageErreur.STATUS_INEXISTANT) {
            res.status(HttpStatusCodes.NOT_FOUND).json({
                erreur: "le status existe pas"
            });
            return;
        }
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenue lors de la mise à jour"
        });
    }
}

async function deleteStatus(req: Req, res: Res) {
    try {
        const { id } = req.params;
        if (!/^\d+$/.test(id)) {
            res.status(HttpStatusCodes.BAD_REQUEST).json({
                erreur: "le id du status doit etre un nombre entier valide"
            });
            return;
        }
        await statusService.deleteStatus(Number(id));
        res.status(HttpStatusCodes.OK).json({ message: "le status a été supprimé" });
    } catch (e: any) {
        if (e.message === messageErreur.STATUS_INEXISTANT) {
            res.status(HttpStatusCodes.NOT_FOUND).json({
                erreur: "le status existe pas"
            });
            return;
        }
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenue lors de la suppression"
        });
    }
}

export default {
    getToutStatus,
    getStatusParId,
    ajoutStatus,
    updateStatus,
    deleteStatus
};