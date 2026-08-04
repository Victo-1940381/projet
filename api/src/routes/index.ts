import { Router, Response, Request, NextFunction } from 'express';

import Paths from '@src/common/constants/Paths';
import jetonRoutes from './jetonRoutes';
import HttpStatusCodes from '@src/common/constants/HttpStatusCodes';
import { verifierToken } from '@src/middleware/authMiddleware';

import developpeurRoute from '@src/routes/developpeurRoute';
import developpeurJeuRoute from '@src/routes/developpeurJeuRoutes';
import editeurRoute from '@src/routes/editeurRoute';
import editeurJeuRoute from '@src/routes/editeurJeuRoute';
import jeuRoute from '@src/routes/jeuRoute';
import noteRoute from '@src/routes/noteRoute';
import plateformeRoute from '@src/routes/plateformeRoute';
import plateformeJeuRoute from '@src/routes/plateformeJeuRoutes';
import statusRoute from '@src/routes/statusRoute';
import typeJeuRoute from '@src/routes/typeJeuRoute';
import typeJeuJeuRoute from '@src/routes/typeJeuJeuRoute';
import utilisateurRoute from '@src/routes/utilisateurRoute';
import { validateDeveloppeur } from '@src/middleware/validation';

/******************************************************************************
                                Middlewares
******************************************************************************/

function ValiderUser(req: Request, res: Response, next: NextFunction) {
    interface ILogin {
        nom: string,
        pass: string
    }
    interface IRequestBody {
        userLogin: ILogin;
    }
    const body: IRequestBody = req.body;
    if (!body || !body.userLogin) {
        res.status(HttpStatusCodes.BAD_REQUEST).send({ error: 'userLogin requis' }).end();
        return;
    }
    if (!body.userLogin.nom) {
        res.status(HttpStatusCodes.BAD_REQUEST).send({ error: 'nom requis' }).end();
        return;
    }
    if (!body.userLogin.pass) {
        res.status(HttpStatusCodes.BAD_REQUEST).send({ error: 'pass requis' }).end();
        return;
    }
    next();
}

/**
 * Middleware réutilisable pour valider les champs obligatoires dans req.body
 */
export function validerBody(champsRequis: string[]) {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.body || typeof req.body !== 'object') {
      res.status(HttpStatusCodes.BAD_REQUEST).json({ erreur: 'Le corps de la requête est requis' });
      return;
    }

    for (const champ of champsRequis) {
      if (req.body[champ] === undefined || req.body[champ] === null) {
        res.status(HttpStatusCodes.BAD_REQUEST).json({ erreur: `Le champ '${champ}' est obligatoire` });
        return;
      }
    }
    next();
  };
}
export function validerQuery(champsRequis: string[]) {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.query || typeof req.query !== 'object') {
      res.status(HttpStatusCodes.BAD_REQUEST).json({ erreur: 'Les paramètres d\'URL sont requis' });
      return;
    }

    for (const champ of champsRequis) {
      if (req.query[champ] === undefined || req.query[champ] === null || req.query[champ] === '') {
        res.status(HttpStatusCodes.BAD_REQUEST).json({ erreur: `Le paramètre d'URL '${champ}' est obligatoire` });
        return;
      }
    }
    next();
  };
}

/******************************************************************************
                                Routeurs
******************************************************************************/

// 1. Développeurs
const developpeurRouter = Router();
developpeurRouter.get(Paths.Developpeurs.Get, developpeurRoute.getToutDeveloppeurs);
developpeurRouter.get(Paths.Developpeurs.GetApprouves, developpeurRoute.getToutDeveloppeursApprouves);
developpeurRouter.get(Paths.Developpeurs.GetAttente, developpeurRoute.getToutDeveloppeursAttente);
developpeurRouter.get(Paths.Developpeurs.GetAnnee,validerQuery(['debut','fin']), developpeurRoute.getDeveloppeurParAnnee);
developpeurRouter.get(Paths.Developpeurs.GetById, developpeurRoute.getDeveloppeurParId);
developpeurRouter.post(Paths.Developpeurs.Add, developpeurRoute.ajoutDeveloppeur);
developpeurRouter.put(Paths.Developpeurs.UpdateStatus, validerBody(['status']), developpeurRoute.updateStatusDeveloppeur);
developpeurRouter.put(Paths.Developpeurs.Update, developpeurRoute.updateDeveloppeur);
developpeurRouter.delete(Paths.Developpeurs.Delete, developpeurRoute.deleteDeveloppeur);

// 2. Développeurs-Jeux
const developpeurJeuRouter = Router();
developpeurJeuRouter.get(Paths.DeveloppeursJeux.Get, developpeurJeuRoute.getToutDeveloppeurJeu);
developpeurJeuRouter.get(Paths.DeveloppeursJeux.GetByJeu, developpeurJeuRoute.getDeveloppeurJeuParJeu);
developpeurJeuRouter.get(Paths.DeveloppeursJeux.GetByDeveloppeur, developpeurJeuRoute.getDeveloppeurJeuParDeveloppeur);
developpeurJeuRouter.post(Paths.DeveloppeursJeux.Add, developpeurJeuRoute.ajoutDeveloppeurJeu);
developpeurJeuRouter.delete(Paths.DeveloppeursJeux.DeleteUn, developpeurJeuRoute.deleteUnDeveloppeurJeu);
developpeurJeuRouter.delete(Paths.DeveloppeursJeux.DeleteByJeu, developpeurJeuRoute.deleteDeveloppeurJeuParJeu);
developpeurJeuRouter.delete(Paths.DeveloppeursJeux.DeleteByDeveloppeur, developpeurJeuRoute.deleteDeveloppeurJeuParDeveloppeur);

// 3. Éditeurs
const editeurRouter = Router();
editeurRouter.get(Paths.Editeurs.Get, editeurRoute.getToutEditeurs);
editeurRouter.get(Paths.Editeurs.GetApprouves, editeurRoute.getToutEditeursApprouves);
editeurRouter.get(Paths.Editeurs.GetAttente, editeurRoute.getToutEditeursAttente);
editeurRouter.get(Paths.Editeurs.GetAnnee,validerQuery(['debut','fin']), editeurRoute.getEditeurParAnnee);
editeurRouter.get(Paths.Editeurs.GetById, editeurRoute.getEditeurParId);
editeurRouter.post(Paths.Editeurs.Add, editeurRoute.ajoutEditeur);
editeurRouter.put(Paths.Editeurs.UpdateStatus, validerBody(['status']), editeurRoute.updateStatusEditeur);
editeurRouter.put(Paths.Editeurs.Update, editeurRoute.updateEditeur);
editeurRouter.delete(Paths.Editeurs.Delete, editeurRoute.deleteEditeur);

// 4. Éditeurs-Jeux
const editeurJeuRouter = Router();
editeurJeuRouter.get(Paths.EditeursJeux.Get, editeurJeuRoute.getToutEditeurJeu);
editeurJeuRouter.get(Paths.EditeursJeux.GetByJeu, editeurJeuRoute.getEditeurJeuParJeu);
editeurJeuRouter.get(Paths.EditeursJeux.GetByEditeur, editeurJeuRoute.getEditeurJeuParEditeur);
editeurJeuRouter.post(Paths.EditeursJeux.Add, editeurJeuRoute.ajoutEditeurJeu);
editeurJeuRouter.delete(Paths.EditeursJeux.DeleteUn, editeurJeuRoute.deleteUnEditeurJeu);
editeurJeuRouter.delete(Paths.EditeursJeux.DeleteByJeu, editeurJeuRoute.deleteEditeurJeuParJeu);
editeurJeuRouter.delete(Paths.EditeursJeux.DeleteByEditeur, editeurJeuRoute.deleteEditeurJeuParEditeur);

// 5. Jeux
const jeuRouter = Router();
jeuRouter.get(Paths.Jeux.Get, jeuRoute.getToutJeux);
jeuRouter.get(Paths.Jeux.GetApprouves, jeuRoute.getToutJeuxApprouves);
jeuRouter.get(Paths.Jeux.GetAttente, jeuRoute.getToutJeuxAttente);
jeuRouter.get(Paths.Jeux.GetByGenre, jeuRoute.getJeuParGenre);
jeuRouter.get(Paths.Jeux.GetByDeveloppeur, jeuRoute.getJeuPardeveloppeur);
jeuRouter.get(Paths.Jeux.GetByEditeur, jeuRoute.getJeuParEditeur);
jeuRouter.get(Paths.Jeux.GetByPlateforme, jeuRoute.getJeuParplateforme);
jeuRouter.get(Paths.Jeux.GetById, jeuRoute.getJeuParId);
jeuRouter.post(Paths.Jeux.Add, validerBody(['jeu', 'idPlateforme', 'idDeveloppeur', 'idEditeur', 'idTypeJeu']), jeuRoute.ajoutJeu);
jeuRouter.put(Paths.Jeux.UpdateNote, validerBody([ 'note']), jeuRoute.updateNoteJeu);
jeuRouter.put(Paths.Jeux.UpdateStatus, validerBody([ 'status']), jeuRoute.updateStatusJeu);
jeuRouter.put(Paths.Jeux.Update, validerBody(['jeu', 'idPlateforme', 'idDeveloppeur', 'idEditeur', 'idTypeJeu']), jeuRoute.updateJeu);
jeuRouter.delete(Paths.Jeux.Delete, jeuRoute.deleteJeu);

// 6. Notes
const noteRouter = Router();
noteRouter.get(Paths.Notes.Get, noteRoute.getToutNotes);
noteRouter.get(Paths.Notes.GetByJeu, noteRoute.getNoteParJeu);
noteRouter.get(Paths.Notes.GetById, noteRoute.getNoteParId);
noteRouter.post(Paths.Notes.Add, noteRoute.ajoutNote);
noteRouter.put(Paths.Notes.Update, noteRoute.updateNote);
noteRouter.delete(Paths.Notes.Delete, noteRoute.deleteNote);

// 7. Plateformes
const plateformeRouter = Router();
plateformeRouter.get(Paths.Plateformes.Get, plateformeRoute.getToutPlateformes);
plateformeRouter.get(Paths.Plateformes.GetById, plateformeRoute.getPlateformeParId);
plateformeRouter.post(Paths.Plateformes.Add, plateformeRoute.ajoutPlateforme);
plateformeRouter.put(Paths.Plateformes.Update, plateformeRoute.updatePlateforme);
plateformeRouter.delete(Paths.Plateformes.Delete, plateformeRoute.deletePlateforme);

// 8. Plateformes-Jeux
const plateformeJeuRouter = Router();
plateformeJeuRouter.get(Paths.PlateformesJeux.Get, plateformeJeuRoute.getToutPlateformeJeu);
plateformeJeuRouter.get(Paths.PlateformesJeux.GetByJeu, plateformeJeuRoute.getPlatformeJeuParJeu);
plateformeJeuRouter.get(Paths.PlateformesJeux.GetByPlateforme, plateformeJeuRoute.getPlatformeJeuParPlateforme);
plateformeJeuRouter.post(Paths.PlateformesJeux.Add, plateformeJeuRoute.ajoutPlateformeJeu);
plateformeJeuRouter.delete(Paths.PlateformesJeux.DeleteUn, plateformeJeuRoute.deletePlateformeJeu);
plateformeJeuRouter.delete(Paths.PlateformesJeux.DeleteByJeu, plateformeJeuRoute.deletePlateformeJeuParJeu);
plateformeJeuRouter.delete(Paths.PlateformesJeux.DeleteByPlateforme, plateformeJeuRoute.deletePlateformeJeuParPlateforme);

// 9. Status
const statusRouter = Router();
statusRouter.get(Paths.Status.Get, statusRoute.getToutStatus);
statusRouter.get(Paths.Status.GetById, statusRoute.getStatusParId);
statusRouter.post(Paths.Status.Add, statusRoute.ajoutStatus);
statusRouter.put(Paths.Status.Update, statusRoute.updateStatus);
statusRouter.delete(Paths.Status.Delete, statusRoute.deleteStatus);

// 10. Types de jeu
const typeJeuRouter = Router();
typeJeuRouter.get(Paths.TypesJeux.Get, typeJeuRoute.getToutTypeJeux);
typeJeuRouter.get(Paths.TypesJeux.GetById, typeJeuRoute.getTypeJeuParId);
typeJeuRouter.post(Paths.TypesJeux.Add, typeJeuRoute.ajoutTypeJeu);
typeJeuRouter.put(Paths.TypesJeux.Update, typeJeuRoute.updateTypeJeu);
typeJeuRouter.delete(Paths.TypesJeux.Delete, typeJeuRoute.deleteTypeJeu);

// 11. Types de jeu - Jeux
const typeJeuJeuRouter = Router();
typeJeuJeuRouter.get(Paths.TypesJeuxJeux.Get, typeJeuJeuRoute.getToutTypeJeuJeu);
typeJeuJeuRouter.get(Paths.TypesJeuxJeux.GetByJeu, typeJeuJeuRoute.getTypeJeuParJeu);
typeJeuJeuRouter.get(Paths.TypesJeuxJeux.GetByTypeJeu, typeJeuJeuRoute.getTypeJeuJeuParTypeJeu);
typeJeuJeuRouter.post(Paths.TypesJeuxJeux.Add, typeJeuJeuRoute.ajoutTypeJeuJeu);
typeJeuJeuRouter.delete(Paths.TypesJeuxJeux.DeleteUn, typeJeuJeuRoute.deleteUnTypeJeuJeu);
typeJeuJeuRouter.delete(Paths.TypesJeuxJeux.DeleteByJeu, typeJeuJeuRoute.deleteTypeJeuJeuParJeu);
typeJeuJeuRouter.delete(Paths.TypesJeuxJeux.DeleteByTypeJeu, typeJeuJeuRoute.deleteTypeJeuJeuParTypeJeu);

// 12. Utilisateurs
const utilisateurRouter = Router();
utilisateurRouter.get(Paths.Utilisateurs.Get, utilisateurRoute.getToutUtilisateurs);
utilisateurRouter.get(Paths.Utilisateurs.GetByNom, utilisateurRoute.getUtilisateurParNom);
utilisateurRouter.get(Paths.Utilisateurs.GetById, utilisateurRoute.getUtilisateurParId);
utilisateurRouter.post(Paths.Utilisateurs.Add, utilisateurRoute.ajoutUtilisateur);
utilisateurRouter.put(Paths.Utilisateurs.UpdateAdmin, validerBody(['admin']), utilisateurRoute.updateAdmin);
utilisateurRouter.put(Paths.Utilisateurs.UpdateMotDePasse, validerBody(['mot_de_passe']), utilisateurRoute.updateMotDePasse);
utilisateurRouter.put(Paths.Utilisateurs.Update, utilisateurRoute.updateUtilisateur);
utilisateurRouter.delete(Paths.Utilisateurs.Delete, utilisateurRoute.deleteUtilisateur);

/******************************************************************************
                                Assembly
******************************************************************************/

const apiRouter = Router();

// ----------------------- route publique (Publique) ------------------------- //

const tokenRouter = Router();
tokenRouter.post(Paths.GenerateToken.Get, ValiderUser, jetonRoutes.generateToken);

apiRouter.use(Paths.GenerateToken.Base, tokenRouter);
const publicUtilisateurRouter = Router();
publicUtilisateurRouter.post(Paths.Utilisateurs.Add, utilisateurRoute.ajoutUtilisateur);
apiRouter.use(Paths.Utilisateurs.Base, publicUtilisateurRouter);

// ----------------------- Middleware Auth --------------------------------- //

apiRouter.use(verifierToken);

// ----------------------- Routes Protégées -------------------------------- //

apiRouter.use(Paths.Developpeurs.Base, developpeurRouter);
apiRouter.use(Paths.DeveloppeursJeux.Base, developpeurJeuRouter);
apiRouter.use(Paths.Editeurs.Base, editeurRouter);
apiRouter.use(Paths.EditeursJeux.Base, editeurJeuRouter);
apiRouter.use(Paths.Jeux.Base, jeuRouter);
apiRouter.use(Paths.Notes.Base, noteRouter);
apiRouter.use(Paths.Plateformes.Base, plateformeRouter);
apiRouter.use(Paths.PlateformesJeux.Base, plateformeJeuRouter);
apiRouter.use(Paths.Status.Base, statusRouter);
apiRouter.use(Paths.TypesJeux.Base, typeJeuRouter);
apiRouter.use(Paths.TypesJeuxJeux.Base, typeJeuJeuRouter);
apiRouter.use(Paths.Utilisateurs.Base, utilisateurRouter);

/******************************************************************************
                                Export
******************************************************************************/

export default apiRouter;