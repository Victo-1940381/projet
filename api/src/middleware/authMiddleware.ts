import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'votre_cle_secrete_ultra_securisee';

// Extension du type Request d'Express pour y attacher l'utilisateur décodé
export interface RequestAvecUser extends Request {
  user?: {
    id: number;
    nom: string;
    admin: number;
  };
}

// Middleware pour vérifier si le token est présent et valide
export function verifierToken(req: RequestAvecUser, res: Response, next: NextFunction) {
  const authHeader = req.headers['authorization'];
  
  // Format attendu : "Bearer <TOKEN>"
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Accès refusé. Aucun token fourni.' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as RequestAvecUser['user'];
    req.user = decoded; // On attache les infos de l'utilisateur à la requête
    next(); // On passe au middleware/contrôleur suivant
  } catch (error) {
    return res.status(403).json({ message: 'Token invalide ou expiré.' });
  }
}

