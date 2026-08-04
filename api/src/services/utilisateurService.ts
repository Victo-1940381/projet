import { messageErreur } from "@src/common/utils/erreur";
import { IUtilisateur } from "@src/models/utilisateurModel";
import utilisateurRepo from "@src/repos/utilisateurRepo";
import bcrypt from "bcrypt";
async function getToutUtilisateurs(): Promise<IUtilisateur[]> {
    return utilisateurRepo.getToutUtilisateurs();
}
function getUtilisateurParId(id: number): Promise<IUtilisateur | null> {
    return utilisateurRepo.getUtilisateurParId(id);
}
function getUtilisateurParNom(nom: string): Promise<IUtilisateur | null> {
    return utilisateurRepo.getUtilisateurParNom(nom);
}
async function ajoutUtilisateur(utilisateur: IUtilisateur): Promise<void> {
    const passcrypte = await bcrypt.hash(utilisateur.mot_de_passe, 10);
    const nouveauUtilisateur: IUtilisateur = {
        nom: utilisateur.nom,
        mot_de_passe: passcrypte,
        admin: utilisateur.admin
    };
    return utilisateurRepo.ajoutUtilisateur(nouveauUtilisateur);
}
async function updateUtilisateur(id: number, utilisateur: IUtilisateur): Promise<void> {
    const verif= await utilisateurRepo.getUtilisateurParId(id);
    if (!verif) {
        throw new Error(messageErreur.UTILISATEUR_INEXISTANT);
    }
    const passcrypte = await bcrypt.hash(utilisateur.mot_de_passe, 10);
    const nouveauUtilisateur: IUtilisateur = {
        nom: utilisateur.nom,
        mot_de_passe: passcrypte,
        admin: utilisateur.admin
    };
    return utilisateurRepo.updateUtilisateur(id, nouveauUtilisateur);
}
async function updateAdmin(id: number, admin: boolean): Promise<void> {
    const verif= await utilisateurRepo.getUtilisateurParId(id);
    if (!verif) {
        throw new Error(messageErreur.UTILISATEUR_INEXISTANT);
    }
    return utilisateurRepo.updateAdmin(id, admin);
}
async function updateMotDePasse(id: number, mot_de_passe: string): Promise<void> { 
    const verif= await utilisateurRepo.getUtilisateurParId(id);
    if (!verif) {
        throw new Error(messageErreur.UTILISATEUR_INEXISTANT);
    }
    const passcrypte = await bcrypt.hash(mot_de_passe, 10);
    return utilisateurRepo.updateMotDePasse(id, passcrypte);
}
function deleteUtilisateur(id: number): Promise<void> {
    const verif= utilisateurRepo.getUtilisateurParId(id);
    if (!verif) {
        throw new Error(messageErreur.UTILISATEUR_INEXISTANT);
    }
    return utilisateurRepo.deleteUtilisateur(id);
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