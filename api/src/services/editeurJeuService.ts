import { messageErreur } from "@src/common/utils/erreur";
import { IEditeurJeu } from "@src/models/editeurJeuModel";
import editeurJeuRepo from "@src/repos/editeurJeuRepo";
import editeurRepo from "@src/repos/editeurRepo";
import jeuRepo from "@src/repos/jeuRepo";

function getToutEditeurJeu():Promise<IEditeurJeu[]>{
    return editeurJeuRepo.getToutEditeurJeu();
}
function getEditeurJeuParJeu(jeu:number):Promise<IEditeurJeu[]>{
    const verif = jeuRepo.getJeuParId(jeu);
    if (!verif){
        throw new Error(messageErreur.JEU_INEXISTANT);
    }
    return editeurJeuRepo.getEditeurJeuParJeu(jeu);
}
function getEditeurJeuParEditeur(editeur:number):Promise<IEditeurJeu[]>{
    const verif = editeurRepo.getEditeurParId(editeur);
    if (!verif){
        throw new Error(messageErreur.EDITEUR_INEXISTANT);
    }
    return editeurJeuRepo.getEditeurJeuParEditeur(editeur);
}
async function ajoutEditeurJeu(editeurJeu: IEditeurJeu):Promise<void>{
    return editeurJeuRepo.ajoutEditeurJeu(editeurJeu);
}
function deleteUnEditeurJeu(jeu: number, editeur: number):Promise<void>{
    const verif = jeuRepo.getJeuParId(jeu);
    if(!verif){
        throw new Error(messageErreur.JEU_INEXISTANT);
    }
    const verif2 = editeurRepo.getEditeurParId(editeur);
    if(!verif2){
        throw new Error(messageErreur.EDITEUR_INEXISTANT);
    }
    return editeurJeuRepo.deleteUnEditeurJeu(jeu,editeur);
}
function deleteEditeurJeuParJeu(jeu:number):Promise<void>{
    const verif = jeuRepo.getJeuParId(jeu);
    if(!verif){
        throw new Error(messageErreur.JEU_INEXISTANT);
    }
    return editeurJeuRepo.deleteEditeurJeuParJeu(jeu);
}
function deleteEditeurJeuParEditeur(editeur:number):Promise<void>{
     const verif = editeurRepo.getEditeurParId(editeur);
    if(!verif){
        throw new Error(messageErreur.EDITEUR_INEXISTANT);
    }
    return editeurJeuRepo.deleteEditeurJeuParEditeur(editeur);
}
export default {
    getToutEditeurJeu,
    getEditeurJeuParJeu,
    getEditeurJeuParEditeur,
    ajoutEditeurJeu,
    deleteUnEditeurJeu,
    deleteEditeurJeuParJeu,
    deleteEditeurJeuParEditeur
}