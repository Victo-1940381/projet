import authService from '@src/services/authService';
import HttpStatusCodes from '@src/common/constants/HttpStatusCodes';
import { messageErreur } from '@src/common/utils/erreur';
import parseReq from './common/parseReq';
import {Req, Res} from './common/express-types';
import { NextFunction,Request,Response } from 'express';

// **** Functions **** //

/******************************************************************************
                                Constants
******************************************************************************/
interface IUserLogin{
    userLogin: {
        nom:string,
        pass:string
    }
}

/**
 * Générer un jeton.
 *
 * @param {IReq} req - La requête au serveur
 * @param {IRes} res - La réponse du serveur
 */
async function generateToken(req: Req, res: Res) {
  const {userLogin} = req.body as unknown as IUserLogin 
  const token = await authService.loginService(userLogin.nom, userLogin.pass);
  if(token.token.trim().length === 0){
    return res.status (HttpStatusCodes.NOT_FOUND).send(messageErreur.UTILISATEUR_INEXISTANT);
  }
  else{return res.status (HttpStatusCodes.OK).send({ token: token });}
  
}

// **** Export default **** //

export default {
  generateToken,
} as const;