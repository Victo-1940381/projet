import { messageErreur } from "@src/common/utils/erreur";
import { IEditeur } from "@src/models/editeurModel";
import editeurRepo from "@src/repos/editeurRepo";
import statusRepo from "@src/repos/statusRepo";

function getToutEditeurs(): Promise<IEditeur[]> {
    return editeurRepo.getToutEditeurs();
}
function getToutEditeursApprouves(): Promise<IEditeur[]> {
    return editeurRepo.getToutEditeursApprouves();
}
function getToutEditeursAttente(): Promise<IEditeur[]> {
    return editeurRepo.getToutEditeursAttente();
}
function getEditeurParId(id: number): Promise<IEditeur | null> {
    const verif= editeurRepo.getEditeurParId(id);
    if(!verif){
        throw new Error(messageErreur.EDITEUR_INEXISTANT);
    }
    return editeurRepo.getEditeurParId(id);
}
function getEditeurParAnnee(Debut: number, Fin: number): Promise<IEditeur[]> {
    return editeurRepo.getEditeurParAnnee(Debut, Fin);
}
async function ajoutEditeur(editeur: IEditeur): Promise<void> {
    const nouveauEditeur: IEditeur = {
        ...editeur,
        status: 2
    };
    return editeurRepo.ajoutEditeur(nouveauEditeur);
}
async function updateEditeur(id: number, editeur: IEditeur): Promise<void> {
    const verif= await editeurRepo.getEditeurParId(id);
    if (!verif) {
        throw new Error(messageErreur.EDITEUR_INEXISTANT);
    }
    return editeurRepo.updateEditeur(id, editeur);
};
async function updateStatusEditeur(id: number, status: number): Promise<void> {
    const verif= await editeurRepo.getEditeurParId(id);
    if (!verif) {
        throw new Error(messageErreur.EDITEUR_INEXISTANT);
    }
    const verif2= await statusRepo.getStatusParId(status);
        if (!verif2) {
            throw new Error(messageErreur.STATUS_INEXISTANT);
        }
    return editeurRepo.updateStatusEditeur(id, status);
}
function deleteEditeur(id: number): Promise<void> {
    const verif= editeurRepo.getEditeurParId(id);
    if (!verif) {
        throw new Error(messageErreur.EDITEUR_INEXISTANT);
    }
    return editeurRepo.deleteEditeur(id);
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