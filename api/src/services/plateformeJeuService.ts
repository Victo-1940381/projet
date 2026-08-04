import { messageErreur } from "@src/common/utils/erreur";
import { IPlateformeJeu } from "@src/models/plateformeJeuModel";
import jeuRepo from "@src/repos/jeuRepo";
import plateformeJeuRepo from "@src/repos/plateformeJeuRepo";
import plateformeRepo from "@src/repos/plateformeRepo";

function getToutPlateformeJeu(): Promise<IPlateformeJeu[]> {
    return plateformeJeuRepo.getToutPlateformeJeu();
}
function getPlatformeJeuParJeu(jeu: number): Promise<IPlateformeJeu[]> {
    const verif = jeuRepo.getJeuParId(jeu);
    if(!verif){
        throw new Error(messageErreur.PLATEFORME_INEXISTANT);
    }
    return plateformeJeuRepo.getPlatformeJeuParJeu(jeu);
}
function getPlatformeJeuParPlateforme(plateforme: number): Promise<IPlateformeJeu[]> {
     const verif = plateformeRepo.getPlateformeParId(plateforme);
    if(!verif){
        throw new Error(messageErreur.PLATEFORME_INEXISTANT);
    }
    return plateformeJeuRepo.getPlatformeJeuParPlateforme(plateforme);
}
async function ajoutPlateformeJeu(plateformeJeu: IPlateformeJeu): Promise<void> {
    const nouveauPlateformeJeu: IPlateformeJeu = {
        ...plateformeJeu
    };
    return plateformeJeuRepo.ajoutPlateformeJeu(nouveauPlateformeJeu);
}
function deletePlateformeJeu(jeu: number, plateforme: number): Promise<void> {
     const verif = jeuRepo.getJeuParId(jeu);
    if(!verif){
        throw new Error(messageErreur.JEU_INEXISTANT);
    }
    const verif2 = plateformeRepo.getPlateformeParId(plateforme);
    if(!verif2){
        throw new Error(messageErreur.PLATEFORME_INEXISTANT);
    }
    return plateformeJeuRepo.deletePlateformeJeu(jeu, plateforme);
}
function deletePlateformeJeuParJeu(jeu: number): Promise<void> {
      const verif = jeuRepo.getJeuParId(jeu);
    if(!verif){
        throw new Error(messageErreur.JEU_INEXISTANT);
    }
    return plateformeJeuRepo.deletePlateformeJeuParJeu(jeu);
}
function deletePlateformeJeuParPlateforme(plateforme: number): Promise<void> {
    const verif = plateformeRepo.getPlateformeParId(plateforme);
    if(!verif){
        throw new Error(messageErreur.PLATEFORME_INEXISTANT);
    }
    return plateformeJeuRepo.deletePlateformeJeuParPlateforme(plateforme);
}
export default{
    getPlatformeJeuParJeu,
    getPlatformeJeuParPlateforme,
    getToutPlateformeJeu,
    ajoutPlateformeJeu,
    deletePlateformeJeu,
    deletePlateformeJeuParJeu,
    deletePlateformeJeuParPlateforme
};