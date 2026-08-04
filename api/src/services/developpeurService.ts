import { messageErreur } from "@src/common/utils/erreur";
import { IDeveloppeur } from "@src/models/developpeurModel";
import developpeurRepo from "@src/repos/developpeurRepo";
import statusRepo from "@src/repos/statusRepo";

function getToutDeveloppeurs(): Promise<IDeveloppeur[]> {
    return developpeurRepo.getToutDeveloppeurs();
}
function getToutDeveloppeursApprouves(): Promise<IDeveloppeur[]> {
    return developpeurRepo.getToutDeveloppeursApprouves();
}
function getToutDeveloppeursAttente(): Promise<IDeveloppeur[]> {
    return developpeurRepo.getToutDeveloppeursAttente();
}
function getDeveloppeurParId(id: number): Promise<IDeveloppeur | null> {
    const verif= developpeurRepo.getDeveloppeurParId(id);
    if (!verif) {
        throw new Error(messageErreur.DEVELOPPEUR_INEXISTANTE);
    }
    return developpeurRepo.getDeveloppeurParId(id);
}
function getDeveloppeurParAnnee(Debut: number, Fin: number): Promise<IDeveloppeur[]> {
    return developpeurRepo.getDeveloppeurParAnnee(Debut, Fin);
}
async function ajoutDeveloppeur(developpeur: IDeveloppeur): Promise<void> {
    const nouveauDeveloppeur: IDeveloppeur = {
        ...developpeur,
        status: 2
    };
    return developpeurRepo.ajoutDeveloppeur(nouveauDeveloppeur);
}
async function updateDeveloppeur(id: number, developpeur: IDeveloppeur): Promise<void> {
    const verif= await developpeurRepo.getDeveloppeurParId(id);
    if (!verif) {
        throw new Error(messageErreur.DEVELOPPEUR_INEXISTANTE);
    }
    return developpeurRepo.updateDeveloppeur(id, developpeur);
}
async function updateStatusDeveloppeur(id: number, status: number): Promise<void> {
    const verif= await developpeurRepo.getDeveloppeurParId(id);
    if (!verif) {
        throw new Error(messageErreur.DEVELOPPEUR_INEXISTANTE);
    }
    const verif2= await statusRepo.getStatusParId(status);
    if (!verif2) {
        throw new Error(messageErreur.STATUS_INEXISTANT);
    }
    return developpeurRepo.updateStatusDeveloppeur(id, status);
}
function deleteDeveloppeur(id: number): Promise<void> {
    const verif= developpeurRepo.getDeveloppeurParId(id);
    if (!verif) {
        throw new Error(messageErreur.DEVELOPPEUR_INEXISTANTE);
    }
    return developpeurRepo.deleteDeveloppeur(id);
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
