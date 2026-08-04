import { messageErreur } from "@src/common/utils/erreur";
import { IJeux } from "@src/models/jeuxModel";
import developpeurJeuRepo from "@src/repos/developpeurJeuRepo";
import developpeurRepo from "@src/repos/developpeurRepo";
import editeurJeuRepo from "@src/repos/editeurJeuRepo";
import editeurRepo from "@src/repos/editeurRepo";
import jeuRepo from "@src/repos/jeuRepo";
import plateformeJeuRepo from "@src/repos/plateformeJeuRepo";
import plateformeRepo from "@src/repos/plateformeRepo";
import statusRepo from "@src/repos/statusRepo";
import typeJeuJeuRepo from "@src/repos/typeJeuJeuRepo";
import typeJeuRepo from "@src/repos/typeJeuRepo";

function getToutJeux(): Promise<IJeux[]> {
    return jeuRepo.getToutJeux();
}
function getToutJeuxApprouves(): Promise<IJeux[]> {
    return jeuRepo.getToutJeuxApprouves();
}
function getToutJeuxAttente(): Promise<IJeux[]> {
    return jeuRepo.getToutJeuxAttente();
}
function getJeuParId(id: number): Promise<IJeux | null> {
    const verif= jeuRepo.getJeuParId(id);
    if (!verif) {
        throw new Error(messageErreur.JEU_INEXISTANT);
    }
    return jeuRepo.getJeuParId(id);
}
async function ajoutJeu(jeu: IJeux,idPlateforme: number[],idDeveloppeur: number[],idEditeur: number[],idTypeJeu: number[]): Promise<void> {
    async function verifierIds(ids: number[], repoGetById: (id: number) => Promise<any>, nomEntite: string) {
    // On vérifie tous les IDs du tableau en parallèle avec Promise.all
    const resultats = await Promise.all(ids.map(id => repoGetById(id)));
    
    // Si un résultat est null/undefined, c'est que cet ID n'existe pas !
    const existeTous = resultats.every(item => item !== null && item !== undefined);
    
    if (!existeTous) {
      throw new Error(nomEntite);
    }
  }

  // 2. Lancer la vérification de TOUS les tableaux d'IDs en parallèle
  await Promise.all([
    verifierIds(idPlateforme, (id) => plateformeRepo.getPlateformeParId(id), messageErreur.PLATEFORMES_INEXISTANT),
    verifierIds(idDeveloppeur, (id) => developpeurRepo.getDeveloppeurParId(id), messageErreur.DEVELOPPEURS_INEXISTANTE),
    verifierIds(idEditeur, (id) => editeurRepo.getEditeurParId(id), messageErreur.EDITEURS_INEXISTANT),
    verifierIds(idTypeJeu, (id) => typeJeuRepo.getTypeJeuParId(id), messageErreur.TYPEJEUX_INEXISTANT)
  ]);
    const nouveauJeu: IJeux = {
        ...jeu,
        status: 2 // Mettre le statut à "en attente" lors de l'ajout d'un nouveau jeu
    };
const jeuId = await jeuRepo.ajoutJeu(nouveauJeu);
 const promessesPlateformes = idPlateforme.map(pId => 
        plateformeJeuRepo.ajoutPlateformeJeu({ jeu: jeuId, plateforme: pId })
    );

    // Développeurs
    const promessesDeveloppeurs = idDeveloppeur.map(dId => 
        developpeurJeuRepo.ajoutDeveloppeurJeu({ jeu: jeuId, developpeur: dId })
    );

    // Éditeurs
    const promessesEditeurs = idEditeur.map(eId => 
        editeurJeuRepo.ajoutEditeurJeu({ jeu: jeuId, editeur: eId })
    );

    // Types de jeux (Genres)
    const promessesTypes = idTypeJeu.map(tId => 
        typeJeuJeuRepo.ajoutTypeJeuJeu({ jeu: jeuId, type_jeu: tId })
    );

    // 3. Exécuter toutes les requêtes de liaison en parallèle
    await Promise.all([
        ...promessesPlateformes,
        ...promessesDeveloppeurs,
        ...promessesEditeurs,
        ...promessesTypes
    ]);
}
async function updateJeu(id: number, jeu: IJeux,idPlateforme: number[],idDeveloppeur: number[],idEditeur: number[],idTypeJeu: number[]): Promise<void> {
    async function verifierIds(ids: number[], repoGetById: (id: number) => Promise<any>, nomEntite: string) {
    // On vérifie tous les IDs du tableau en parallèle avec Promise.all
    const resultats = await Promise.all(ids.map(id => repoGetById(id)));
    
    // Si un résultat est null/undefined, c'est que cet ID n'existe pas !
    const existeTous = resultats.every(item => item !== null && item !== undefined);
    
    if (!existeTous) {
      throw new Error(nomEntite);
    }
  }

  // 2. Lancer la vérification de TOUS les tableaux d'IDs en parallèle
  await Promise.all([
    verifierIds(idPlateforme, (id) => plateformeRepo.getPlateformeParId(id), messageErreur.PLATEFORMES_INEXISTANT),
    verifierIds(idDeveloppeur, (id) => developpeurRepo.getDeveloppeurParId(id), messageErreur.DEVELOPPEURS_INEXISTANTE),
    verifierIds(idEditeur, (id) => editeurRepo.getEditeurParId(id), messageErreur.EDITEURS_INEXISTANT),
    verifierIds(idTypeJeu, (id) => typeJeuRepo.getTypeJeuParId(id), messageErreur.TYPEJEUX_INEXISTANT)
  ]);
    await jeuRepo.updateJeu(id, jeu);

    // 2. Supprimer toutes les anciennes liaisons en parallèle
    await Promise.all([
        plateformeJeuRepo.deletePlateformeJeuParJeu(id),
        developpeurJeuRepo.deleteDeveloppeurJeuParJeu(id),
        editeurJeuRepo.deleteEditeurJeuParJeu(id),
        typeJeuJeuRepo.deleteTypeJeuJeuParJeu(id)
    ]);

    // 3. Préparer les réinsertions des nouvelles liaisons
    const promessesPlateformes = idPlateforme.map(pId => 
        plateformeJeuRepo.ajoutPlateformeJeu({ jeu: id, plateforme: pId })
    );

    const promessesDeveloppeurs = idDeveloppeur.map(dId => 
        developpeurJeuRepo.ajoutDeveloppeurJeu({ jeu: id, developpeur: dId })
    );

    const promessesEditeurs = idEditeur.map(eId => 
        editeurJeuRepo.ajoutEditeurJeu({ jeu: id, editeur: eId })
    );

    const promessesTypes = idTypeJeu.map(tId => 
        typeJeuJeuRepo.ajoutTypeJeuJeu({ jeu: id, type_jeu: tId })
    );

    // 4. Insérer toutes les nouvelles liaisons en parallèle
    await Promise.all([
        ...promessesPlateformes,
        ...promessesDeveloppeurs,
        ...promessesEditeurs,
        ...promessesTypes
    ]);
}
function getJeuParGenre(genre:string): Promise<IJeux[]> {
    return jeuRepo.getJeuParGenre(genre);
}
function getJeuPardeveloppeur(developpeur:string): Promise<IJeux[]> {
    return jeuRepo.getJeuPardeveloppeur(developpeur);
}
function getJeuParEditeur(editeur:string): Promise<IJeux[]> {
    return jeuRepo.getJeuParEditeur(editeur);
}
function getJeuParplateforme(plateforme:string): Promise<IJeux[]> {
    return jeuRepo.getJeuParplateforme(plateforme);
}
async function updateNoteJeu(id: number, note: number): Promise<void> {
    const verif= await jeuRepo.getJeuParId(id);
    if (!verif) {
        throw new Error(messageErreur.JEU_INEXISTANT);
    }
    return jeuRepo.updateNoteJeu(id, note);
}
async function updateStatusJeu(id: number, status: number): Promise<void> {
    const verif= await jeuRepo.getJeuParId(id);
    if (!verif) {
        throw new Error('JEU_INEXISTANT');
    }
    const verif2 = await statusRepo.getStatusParId(status);
    if(!verif2){
        throw new Error(messageErreur.STATUS_INEXISTANT);
    }
    return jeuRepo.updateStatusJeu(id, status);
}
function deleteJeu(id: number): Promise<void> {
    const verif= jeuRepo.getJeuParId(id);
    if (!verif) {
        throw new Error(messageErreur.JEU_INEXISTANT);
    }
    return jeuRepo.deleteJeu(id);
}
export default{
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