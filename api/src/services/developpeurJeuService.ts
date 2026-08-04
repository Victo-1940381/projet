import { messageErreur } from "@src/common/utils/erreur";
import { IDeveloppeurJeu } from "@src/models/developpeurJeuModel";
import developpeurJeuRepo from "@src/repos/developpeurJeuRepo";
import developpeurRepo from "@src/repos/developpeurRepo";
import jeuRepo from "@src/repos/jeuRepo";


function getToutDeveloppeurJeu():Promise<IDeveloppeurJeu[]>{
    return developpeurJeuRepo.getToutDeveloppeursJeu();
}
function getDeveloppeurJeuParJeu(jeu: number):Promise<IDeveloppeurJeu[]>{
    const verif = jeuRepo.getJeuParId(jeu);
    if(!verif){
        throw new Error(messageErreur.JEU_INEXISTANT);
    }
    return developpeurJeuRepo.getDeveloppeurJeuParJeu(jeu);
}
function getDeveloppeurJeuParDeveloppeur(developpeur: number):Promise<IDeveloppeurJeu[]>{
    const verif = developpeurRepo.getDeveloppeurParId(developpeur);
    if(!verif){
        throw new Error(messageErreur.DEVELOPPEUR_INEXISTANTE);
    }
    return developpeurJeuRepo.getDeveloppeurJeuParDeveloppeur(developpeur);
}
async function ajoutDeveloppeurJeu(developpeurjeu: IDeveloppeurJeu):Promise<void>{
    return developpeurJeuRepo.ajoutDeveloppeurJeu(developpeurjeu);
}
function deleteUnDeveloppeurJeu(jeu: number, developpeur: number): Promise<void>{
    const verif = jeuRepo.getJeuParId(jeu);
    if(!verif){
        throw new Error(messageErreur.JEU_INEXISTANT);
    }
     const verif2 = developpeurRepo.getDeveloppeurParId(developpeur);
    if(!verif2){
        throw new Error(messageErreur.DEVELOPPEUR_INEXISTANTE);
    }
    return developpeurJeuRepo.deleteUnDeveloppeurJeu(jeu,developpeur);
}
function deleteDeveloppeurJeuParJeu(jeu:number):Promise<void>{
    const verif = jeuRepo.getJeuParId(jeu);
    if(!verif){
        throw new Error(messageErreur.JEU_INEXISTANT);
    }
    return developpeurJeuRepo.deleteDeveloppeurJeuParJeu(jeu);
}
function deleteDeveloppeurJeuParDeveloppeur(developpeur:number):Promise<void>{
     const verif = developpeurRepo.getDeveloppeurParId(developpeur);
    if(!verif){
        throw new Error(messageErreur.DEVELOPPEUR_INEXISTANTE);
    }
    return developpeurJeuRepo.deleteDeveloppeurJeuParDeveloppeur(developpeur);
}

export default {
    getToutDeveloppeurJeu,
    getDeveloppeurJeuParJeu,
    getDeveloppeurJeuParDeveloppeur,
    ajoutDeveloppeurJeu,
    deleteUnDeveloppeurJeu,
    deleteDeveloppeurJeuParJeu,
    deleteDeveloppeurJeuParDeveloppeur
};