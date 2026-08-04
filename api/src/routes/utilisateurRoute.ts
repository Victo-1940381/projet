import utilisateurService from "@src/services/utilisateurService";
import { Req, Res } from "./common/express-types";
import HttpStatusCodes from "@src/common/constants/HttpStatusCodes";
import { messageErreur } from "@src/common/utils/erreur";
import { IUtilisateur } from "@src/models/utilisateurModel";
import { validateUtilisateur } from "@src/middleware/validation";

interface IBodyUpdateAdmin {
    admin: boolean;
}

interface IBodyUpdateMotDePasse {
    mot_de_passe: string;
}

async function getToutUtilisateurs(_: Req, res: Res) {
    try {
        const utilisateurs = await utilisateurService.getToutUtilisateurs();
        res.status(HttpStatusCodes.OK).json({ utilisateurs });
    } catch (e) {
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenue en allant chercher les données dans la base de données"
        });
    }
}

async function getUtilisateurParId(req: Req, res: Res) {
    try {
        const { id } = req.params;
        if (!/^\d+$/.test(id)) {
            res.status(HttpStatusCodes.BAD_REQUEST).json({
                erreur: "le id de l'utilisateur doit etre un nombre entier valide"
            });
            return;
        }
        const utilisateur = await utilisateurService.getUtilisateurParId(Number(id));
        if (!utilisateur) {
            res.status(HttpStatusCodes.NOT_FOUND).json({
                erreur: "l'utilisateur existe pas"
            });
            return;
        }
        res.status(HttpStatusCodes.OK).json({ utilisateur });
    } catch (e) {
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenue en allant chercher les données"
        });
    }
}

async function getUtilisateurParNom(req: Req, res: Res) {
    try {
        const { nom } = req.params;
        const utilisateur = await utilisateurService.getUtilisateurParNom(nom);
        if (!utilisateur) {
            res.status(HttpStatusCodes.NOT_FOUND).json({
                erreur: "l'utilisateur existe pas"
            });
            return;
        }
        res.status(HttpStatusCodes.OK).json({ utilisateur });
    } catch (e) {
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenue en allant chercher les données"
        });
    }
}

async function ajoutUtilisateur(req: Req, res: Res) {
    try {
        const utilisateur = req.body as unknown as IUtilisateur;
        if (validateUtilisateur(utilisateur).isValid === false) {
            res.status(HttpStatusCodes.BAD_REQUEST).json({
                erreur: validateUtilisateur(utilisateur).errors
            });
            return;
        }
        await utilisateurService.ajoutUtilisateur(utilisateur);
        res.status(HttpStatusCodes.CREATED).json({ message: "l'utilisateur a été ajouté" });
    } catch (e) {
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenue lors de l'ajout de l'utilisateur"
        });
    }
}

async function updateUtilisateur(req: Req, res: Res) {
    try {
        const { id } = req.params;
        if (!/^\d+$/.test(id)) {
            res.status(HttpStatusCodes.BAD_REQUEST).json({
                erreur: "le id de l'utilisateur doit etre un nombre entier valide"
            });
            return;
        }
        const utilisateur = req.body as unknown as IUtilisateur;
        if (validateUtilisateur(utilisateur).isValid === false) {
            res.status(HttpStatusCodes.BAD_REQUEST).json({
                erreur: validateUtilisateur(utilisateur).errors
            });
            return;
        }
        await utilisateurService.updateUtilisateur(Number(id), utilisateur);
        res.status(HttpStatusCodes.OK).json({ message: "l'utilisateur a été mis à jour" });
    } catch (e: any) {
        if (e.message === messageErreur.UTILISATEUR_INEXISTANT) {
            res.status(HttpStatusCodes.NOT_FOUND).json({
                erreur: "l'utilisateur existe pas"
            });
            return;
        }
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenue lors de la mise à jour"
        });
    }
}

async function updateAdmin(req: Req, res: Res) {
    try {
        const { id } = req.params;
        if (!/^\d+$/.test(id)) {
            res.status(HttpStatusCodes.BAD_REQUEST).json({
                erreur: "le id de l'utilisateur doit etre un nombre entier valide"
            });
            return;
        }
        const { admin } = req.body as unknown as IBodyUpdateAdmin;
        if (typeof admin !== 'boolean') {
            res.status(HttpStatusCodes.BAD_REQUEST).json({
                erreur: "vous devez indiquez si true ou false dans le champs admin qui est requis"
            });
            return;
        }
        await utilisateurService.updateAdmin(Number(id), admin);
        res.status(HttpStatusCodes.OK).json({ message: "le statut d'administrateur a été mis à jour" });
    } catch (e: any) {
        if (e.message === messageErreur.UTILISATEUR_INEXISTANT) {
            res.status(HttpStatusCodes.NOT_FOUND).json({
                erreur: "l'utilisateur existe pas"
            });
            return;
        }
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenue lors de la mise à jour"
        });
    }
}

async function updateMotDePasse(req: Req, res: Res) {
    try {
        const { id } = req.params;
        if (!/^\d+$/.test(id)) {
            res.status(HttpStatusCodes.BAD_REQUEST).json({
                erreur: "le id de l'utilisateur doit etre un nombre entier valide"
            });
            return;
        }
        const { mot_de_passe } = req.body as unknown as IBodyUpdateMotDePasse;
        if (!mot_de_passe || typeof mot_de_passe !== 'string') {
            res.status(HttpStatusCodes.BAD_REQUEST).json({
                erreur: "le mot de passe est requis et doit etre un string"
            });
            return;
        }
        await utilisateurService.updateMotDePasse(Number(id), mot_de_passe);
        res.status(HttpStatusCodes.OK).json({ message: "le mot de passe a été mis à jour" });
    } catch (e: any) {
        if (e.message === messageErreur.UTILISATEUR_INEXISTANT) {
            res.status(HttpStatusCodes.NOT_FOUND).json({
                erreur: "l'utilisateur existe pas"
            });
            return;
        }
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenue lors de la mise à jour"
        });
    }
}

async function deleteUtilisateur(req: Req, res: Res) {
    try {
        const { id } = req.params;
        if (!/^\d+$/.test(id)) {
            res.status(HttpStatusCodes.BAD_REQUEST).json({
                erreur: "le id de l'utilisateur doit etre un nombre entier valide"
            });
            return;
        }
        await utilisateurService.deleteUtilisateur(Number(id));
        res.status(HttpStatusCodes.OK).json({ message: "l'utilisateur a été supprimé" });
    } catch (e: any) {
        if (e.message === messageErreur.UTILISATEUR_INEXISTANT) {
            res.status(HttpStatusCodes.NOT_FOUND).json({
                erreur: "l'utilisateur existe pas"
            });
            return;
        }
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenue lors de la suppression"
        });
    }
}

export default {
    getToutUtilisateurs,
    getUtilisateurParId,
    getUtilisateurParNom,
    ajoutUtilisateur,
    updateUtilisateur,
    updateAdmin,
    updateMotDePasse,
    deleteUtilisateur
};