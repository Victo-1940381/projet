import { messageErreur } from "@src/common/utils/erreur";
import { IPlateforme } from "@src/models/plateformeModel";
import plateformeRepo from "@src/repos/plateformeRepo";

function getToutplateformes(): Promise<IPlateforme[]> {
    return plateformeRepo.getToutPlateformes();
}
function getPlateformeParId(id: number): Promise<IPlateforme | null> {
    return plateformeRepo.getPlateformeParId(id);
}
async function ajoutPlateforme(plateforme: IPlateforme): Promise<void> {
    const nouvellePlateforme: IPlateforme = {
        ...plateforme
    };
    return plateformeRepo.ajoutPlateforme(nouvellePlateforme);
}
async function updatePlateforme(id: number, plateforme: IPlateforme): Promise<void> {
    const verif= await plateformeRepo.getPlateformeParId(id);
    if (!verif) {
        throw new Error(messageErreur.PLATEFORME_INEXISTANT);
    }
    return plateformeRepo.updatePlateforme(id, plateforme);
}
function deletePlateforme(id: number): Promise<void> {
    const verif= plateformeRepo.getPlateformeParId(id);
    if (!verif) {
        throw new Error(messageErreur.PLATEFORME_INEXISTANT);
    }
    return plateformeRepo.deletePlateforme(id);
}
export default {
    getToutplateformes,
    getPlateformeParId,
    ajoutPlateforme,
    updatePlateforme,
    deletePlateforme
};
