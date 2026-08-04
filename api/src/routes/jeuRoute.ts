import jeuService from "@src/services/jeuService";
import { Req, Res } from "./common/express-types";
import HttpStatusCodes from "@src/common/constants/HttpStatusCodes";
import { messageErreur } from "@src/common/utils/erreur";
import { IJeux } from "@src/models/jeuxModel";
import { validateJeux } from "@src/middleware/validation";

interface IBodyAjoutJeu {
    jeu: IJeux;
    idPlateforme: number[];
    idDeveloppeur: number[];
    idEditeur: number[];
    idTypeJeu: number[];
}

interface IBodyUpdateNote {
    note: number;
}

interface IBodyUpdateStatus {
    status: number;
}

function validateIdArray(arr: any, fieldName: string, errors: string[]): boolean {
    if (!arr) {
        errors.push(`Le champ '${fieldName}' est obligatoire.`);
        return false;
    }
    if (!Array.isArray(arr)) {
        errors.push(`Le champ '${fieldName}' doit être un tableau.`);
        return false;
    }
    if (arr.length === 0) {
        errors.push(`Le tableau '${fieldName}' ne doit pas être vide.`);
        return false;
    }

    for (const id of arr) {
        if (typeof id !== 'number' || id <= 0 || !Number.isInteger(id)) {
            errors.push(`Chaque ID dans '${fieldName}' doit être un entier positif.`);
            return false;
        }
    }

    return true;
}

async function getToutJeux(_: Req, res: Res) {
    try {
        const jeux = await jeuService.getToutJeux();
        res.status(HttpStatusCodes.OK).json({ jeux });
    } catch (e) {
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenue en allant chercher les données"
        });
    }
}

async function getToutJeuxApprouves(_: Req, res: Res) {
    try {
        const jeux = await jeuService.getToutJeuxApprouves();
        res.status(HttpStatusCodes.OK).json({ jeux });
    } catch (e) {
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenue en allant chercher les données"
        });
    }
}

async function getToutJeuxAttente(_: Req, res: Res) {
    try {
        const jeux = await jeuService.getToutJeuxAttente();
        res.status(HttpStatusCodes.OK).json({ jeux });
    } catch (e) {
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenue en allant chercher les données"
        });
    }
}

async function getJeuParId(req: Req, res: Res) {
    try {
        const { id } = req.params;
        if (!/^\d+$/.test(id)) {
            res.status(HttpStatusCodes.BAD_REQUEST).json({
                erreur: "le id du jeu doit etre un nombre entier valide"
            });
            return;
        }
        const jeu = await jeuService.getJeuParId(Number(id));
        res.status(HttpStatusCodes.OK).json({ jeu });
    } catch (e: any) {
        if (e.message === messageErreur.JEU_INEXISTANT) {
            res.status(HttpStatusCodes.NOT_FOUND).json({
                erreur: "le jeu existe pas"
            });
            return;
        }
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenue en allant chercher les données"
        });
    }
}

async function ajoutJeu(req: Req, res: Res) {
    try {
        const bodyAjout = req.body as unknown as IBodyAjoutJeu;
        const errors: string[] = [];

        validateIdArray(bodyAjout.idPlateforme, "idPlateforme", errors);
        validateIdArray(bodyAjout.idDeveloppeur, "idDeveloppeur", errors);
        validateIdArray(bodyAjout.idEditeur, "idEditeur", errors);
        validateIdArray(bodyAjout.idTypeJeu, "idTypeJeu", errors);
        
        if (validateJeux(bodyAjout.jeu).isValid === false) {
            for (const erreurs of validateJeux(bodyAjout.jeu).errors) {
                errors.push(erreurs);
            }
        }
        
        if (errors.length > 0) {
            res.status(HttpStatusCodes.BAD_REQUEST).json({ erreur: errors });
            return;
        }

        await jeuService.ajoutJeu(bodyAjout.jeu, bodyAjout.idPlateforme, bodyAjout.idDeveloppeur, bodyAjout.idEditeur, bodyAjout.idTypeJeu);
        res.status(HttpStatusCodes.CREATED).json({ message: "le jeu a été ajouté" });
    } catch (e: any) {
        if (e.message === messageErreur.PLATEFORMES_INEXISTANT) {
            res.status(HttpStatusCodes.NOT_FOUND).json({ erreur: messageErreur.PLATEFORMES_INEXISTANT });
            return;
        }
        if (e.message === messageErreur.DEVELOPPEURS_INEXISTANTE) {
            res.status(HttpStatusCodes.NOT_FOUND).json({ erreur: messageErreur.DEVELOPPEURS_INEXISTANTE });
            return;
        }
        if (e.message === messageErreur.EDITEURS_INEXISTANT) {
            res.status(HttpStatusCodes.NOT_FOUND).json({ erreur: messageErreur.EDITEURS_INEXISTANT });
            return;
        }
        if (e.message === messageErreur.TYPEJEUX_INEXISTANT) {
            res.status(HttpStatusCodes.NOT_FOUND).json({ erreur: messageErreur.TYPEJEUX_INEXISTANT });
            return;
        }
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenue lors de l'ajout du jeu"
        });
    }
}

async function updateJeu(req: Req, res: Res) {
    try {
        const { id } = req.params;
        const bodyUpdate = req.body as unknown as IBodyAjoutJeu;
        if (!/^\d+$/.test(id)) {
            res.status(HttpStatusCodes.BAD_REQUEST).json({
                erreur: "le id du jeu doit etre un nombre entier valide"
            });
            return;
        }
        const errors: string[] = [];

        validateIdArray(bodyUpdate.idPlateforme, "idPlateforme", errors);
        validateIdArray(bodyUpdate.idDeveloppeur, "idDeveloppeur", errors);
        validateIdArray(bodyUpdate.idEditeur, "idEditeur", errors);
        validateIdArray(bodyUpdate.idTypeJeu, "idTypeJeu", errors);

        if (validateJeux(bodyUpdate.jeu).isValid === false) {
            for (const erreurs of validateJeux(bodyUpdate.jeu).errors) {
                errors.push(erreurs);
            }
        }

        if (errors.length > 0) {
            res.status(HttpStatusCodes.BAD_REQUEST).json({ erreur: errors });
            return;
        }

        await jeuService.updateJeu(Number(id), bodyUpdate.jeu, bodyUpdate.idPlateforme, bodyUpdate.idDeveloppeur, bodyUpdate.idEditeur, bodyUpdate.idTypeJeu);
        res.status(HttpStatusCodes.OK).json({ message: "le jeu a été mis à jour" });
    } catch (e: any) {
        if (e.message === messageErreur.PLATEFORMES_INEXISTANT) {
            res.status(HttpStatusCodes.NOT_FOUND).json({ erreur: messageErreur.PLATEFORMES_INEXISTANT });
            return;
        }
        if (e.message === messageErreur.DEVELOPPEURS_INEXISTANTE) {
            res.status(HttpStatusCodes.NOT_FOUND).json({ erreur: messageErreur.DEVELOPPEURS_INEXISTANTE });
            return;
        }
        if (e.message === messageErreur.EDITEURS_INEXISTANT) {
            res.status(HttpStatusCodes.NOT_FOUND).json({ erreur: messageErreur.EDITEURS_INEXISTANT });
            return;
        }
        if (e.message === messageErreur.TYPEJEUX_INEXISTANT) {
            res.status(HttpStatusCodes.NOT_FOUND).json({ erreur: messageErreur.TYPEJEUX_INEXISTANT });
            return;
        }
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenue lors de la mise à jour du jeu"
        });
    }
}

async function getJeuParGenre(req: Req, res: Res) {
    try {
        const { genre } = req.params;
        const jeux = await jeuService.getJeuParGenre(genre);
        res.status(HttpStatusCodes.OK).json({ jeux });
    } catch (e) {
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenue en allant chercher les données"
        });
    }
}

async function getJeuPardeveloppeur(req: Req, res: Res) {
    try {
        const { developpeur } = req.params;
        const jeux = await jeuService.getJeuPardeveloppeur(developpeur);
        res.status(HttpStatusCodes.OK).json({ jeux });
    } catch (e) {
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenue en allant chercher les données"
        });
    }
}

async function getJeuParEditeur(req: Req, res: Res) {
    try {
        const { editeur } = req.params;
        const jeux = await jeuService.getJeuParEditeur(editeur);
        res.status(HttpStatusCodes.OK).json({ jeux });
    } catch (e) {
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenue en allant chercher les données"
        });
    }
}

async function getJeuParplateforme(req: Req, res: Res) {
    try {
        const { plateforme } = req.params;
        const jeux = await jeuService.getJeuParplateforme(plateforme);
        res.status(HttpStatusCodes.OK).json({ jeux });
    } catch (e) {
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenue en allant chercher les données"
        });
    }
}

async function updateNoteJeu(req: Req, res: Res) {
    try {
        const { id } = req.params;
        if (!/^\d+$/.test(id)) {
            res.status(HttpStatusCodes.BAD_REQUEST).json({
                erreur: "le id du jeu doit etre un nombre entier valide"
            });
            return;
        }
        const bodyUpdateNote = req.body as unknown as IBodyUpdateNote;

        await jeuService.updateNoteJeu(Number(id), bodyUpdateNote.note);
        res.status(HttpStatusCodes.OK).json({ message: "la note a été mise à jour" });
    } catch (e: any) {
        if (e.message === messageErreur.JEU_INEXISTANT) {
            res.status(HttpStatusCodes.NOT_FOUND).json({
                erreur: "le jeu existe pas"
            });
            return;
        }
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenue lors de la mise à jour de la note"
        });
    }
}

async function updateStatusJeu(req: Req, res: Res) {
    try {
        const { id } = req.params;
        if (!/^\d+$/.test(id)) {
            res.status(HttpStatusCodes.BAD_REQUEST).json({
                erreur: "le id du jeu doit etre un nombre entier valide"
            });
            return;
        }
        const status = req.body as unknown as IBodyUpdateStatus;
        if (!status.status || typeof status.status !== 'number') {
            res.status(HttpStatusCodes.BAD_REQUEST).json({
                erreur: "le id du status doit être un nombre entier valide et existant"
            });
            return;
        }
        await jeuService.updateStatusJeu(Number(id), status.status);
        res.status(HttpStatusCodes.OK).json({ message: "le statut du jeu a été mis à jour" });
    } catch (e: any) {
        if (e.message === messageErreur.JEU_INEXISTANT || e.message === "JEU_INEXISTANT") {
            res.status(HttpStatusCodes.NOT_FOUND).json({
                erreur: "le jeu existe pas"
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

async function deleteJeu(req: Req, res: Res) {
    try {
        const { id } = req.params;
        if (!/^\d+$/.test(id)) {
            res.status(HttpStatusCodes.BAD_REQUEST).json({
                erreur: "le id du jeu doit etre un nombre entier valide"
            });
            return;
        }
        await jeuService.deleteJeu(Number(id));
        res.status(HttpStatusCodes.OK).json({ message: "le jeu a été supprimé" });
    } catch (e: any) {
        if (e.message === messageErreur.JEU_INEXISTANT) {
            res.status(HttpStatusCodes.NOT_FOUND).json({
                erreur: "le jeu existe pas"
            });
            return;
        }
        res.status(HttpStatusCodes.INTERNAL_SERVER_ERROR).json({
            erreur: "une erreur est survenue lors de la suppression du jeu"
        });
    }
}

export default {
    getToutJeux,
    getToutJeuxApprouves,
    getToutJeuxAttente,
    getJeuParId,
    ajoutJeu,
    updateJeu,
    getJeuParGenre,
    getJeuPardeveloppeur,
    getJeuParEditeur,
    getJeuParplateforme,
    updateNoteJeu,
    updateStatusJeu,
    deleteJeu
};