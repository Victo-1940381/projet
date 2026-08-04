import { messageErreur } from "@src/common/utils/erreur";
import { IEditeurJeu } from "@src/models/editeurJeuModel";
import { ITypeJeuJeu } from "@src/models/typeJeuJeuModel";
import jeuRepo from "@src/repos/jeuRepo";
import typeJeuJeuRepo from "@src/repos/typeJeuJeuRepo";
import typeJeuRepo from "@src/repos/typeJeuRepo";

function getToutTypeJeuJeu():Promise<ITypeJeuJeu[]>{
    return typeJeuJeuRepo.getToutTypeJeuJeu();
}
function getTypeJeuParJeu(jeu:number):Promise<ITypeJeuJeu[]>{
    const verif = jeuRepo.getJeuParId(jeu);
    if (!verif){
        throw new Error(messageErreur.JEU_INEXISTANT);
    }
    return typeJeuJeuRepo.getTypeJeuJeuParJeu(jeu);
}
function getTypeJeuJeuParTypeJeu(typeJeu:number):Promise<ITypeJeuJeu[]>{
    const verif = typeJeuRepo.getTypeJeuParId(typeJeu);
    if (!verif){
        throw new Error(messageErreur.TYPEJEU_INEXISTANT);
    }
    return typeJeuJeuRepo.getTypeJeuJeuParTypeJeu(typeJeu);
}
async function ajoutEditeurJeu(typeJeuJeu: ITypeJeuJeu):Promise<void>{
    return typeJeuJeuRepo.ajoutTypeJeuJeu(typeJeuJeu);
}
function deleteUnTypeJeuJeu(jeu: number, typeJeu: number):Promise<void>{
    const verif = jeuRepo.getJeuParId(jeu);
    if(!verif){
        throw new Error(messageErreur.JEU_INEXISTANT);
    }
    const verif2 = typeJeuRepo.getTypeJeuParId(typeJeu);
    if(!verif2){
        throw new Error(messageErreur.TYPEJEU_INEXISTANT);
    }
    return typeJeuJeuRepo.deleteTypeJeuJeu(jeu,typeJeu);
}
function deleteTypeJeuJeuParJeu(jeu:number):Promise<void>{
    const verif = jeuRepo.getJeuParId(jeu);
    if(!verif){
        throw new Error(messageErreur.JEU_INEXISTANT);
    }
    return typeJeuJeuRepo.deleteTypeJeuJeuParJeu(jeu);
}
function deleteTypeJeuJeuParEditeur(typeJeu:number):Promise<void>{
     const verif = typeJeuRepo.getTypeJeuParId(typeJeu);
    if(!verif){
        throw new Error(messageErreur.TYPEJEU_INEXISTANT);
    }
    return typeJeuJeuRepo.deleteTypeJeuJeuParTypeJeu(typeJeu);
}
export default {
    getToutTypeJeuJeu,
    getTypeJeuParJeu,
    getTypeJeuJeuParTypeJeu,
    ajoutEditeurJeu,
    deleteUnTypeJeuJeu,
    deleteTypeJeuJeuParJeu,
    deleteTypeJeuJeuParEditeur
}