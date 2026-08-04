import { messageErreur } from "@src/common/utils/erreur";
import { ITypeJeu } from "@src/models/typeJeuModel";
import typeJeuRepo from "@src/repos/typeJeuRepo";

function getToutTypeJeux(): Promise<ITypeJeu[]> {
    return typeJeuRepo.getToutTypeJeu();
}
function getTypeJeuParId(id: number): Promise<ITypeJeu | null> {
    return typeJeuRepo.getTypeJeuParId(id);
}
async function ajoutTypeJeu(typeJeu: ITypeJeu): Promise<void> {
    const nouveauTypeJeu: ITypeJeu = {
        ...typeJeu
    };
    return typeJeuRepo.ajoutTypeJeu(nouveauTypeJeu);
}
async function updateTypeJeu(id: number, typeJeu: ITypeJeu): Promise<void> {
    const verif= await typeJeuRepo.getTypeJeuParId(id);
    if (!verif) {
        throw new Error(messageErreur.TYPEJEU_INEXISTANT);
    }
    return typeJeuRepo.updateTypeJeu(id, typeJeu);
}
function deleteTypeJeu(id: number): Promise<void> {
    const verif= typeJeuRepo.getTypeJeuParId(id);
    if (!verif) {
        throw new Error(messageErreur.TYPEJEU_INEXISTANT);
    }
    return typeJeuRepo.deleteTypeJeu(id);
}
export default {
    getToutTypeJeux,
    getTypeJeuParId,
    ajoutTypeJeu,
    updateTypeJeu,
    deleteTypeJeu
};