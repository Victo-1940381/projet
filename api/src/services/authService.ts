import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import * as utilisateurRepo from '../repos/utilisateurRepo';
import { messageErreur } from '@src/common/utils/erreur';

// Clé secrète pour signer le token (à placer idéalement dans un fichier .env)
const JWT_SECRET = process.env.JWT_SECRET || 'votre_cle_secrete_ultra_securisee';

export async function loginService(nom: string, motDePasseTexteBrut: string) {
  // 1. Recherche de l'utilisateur
  const user = await utilisateurRepo.default.getUtilisateurParNom(nom);
  if (!user) {
    throw new Error(messageErreur.IDENTIFIANTS_INVALIDES+"(user)");
  }
//const test= bcrypt.hash(motDePasseTexteBrut,10);
  // 2. Vérification du mot de passe avec bcrypt
  const match = await bcrypt.compare(motDePasseTexteBrut, user.mot_de_passe);
  if (!match) {
    throw new Error(messageErreur.IDENTIFIANTS_INVALIDES+"(pass)");
  }

  // 3. Création du Payload JWT (données publiques embarquées dans le token)
  const payload = {
    id: user.id,
    nom: user.nom,
    admin: user.admin
  };

  // 4. Signature du Token (expire au bout de 24 heures)
  const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '24h' });

  return {
    token,
    user: payload
  };
}
export default{
  loginService
}