/**
 * Fichier de validation unifié pour les interfaces de ProjetJeu
 */

import { IDeveloppeurJeu } from "@src/models/developpeurJeuModel";
import { IDeveloppeur } from "@src/models/developpeurModel";
import { IEditeurJeu } from "@src/models/editeurJeuModel";
import { IEditeur } from "@src/models/editeurModel";
import { IJeux } from "@src/models/jeuxModel";
import { INote } from "@src/models/noteModel";
import { IPlateformeJeu } from "@src/models/plateformeJeuModel";
import { IPlateforme } from "@src/models/plateformeModel";
import { IStatus } from "@src/models/statusModel";
import { ITypeJeu } from "@src/models/typeJeuModel";
import { ITypeJeuJeu } from "@src/models/typeJeuJeuModel";
import { IUtilisateur } from "@src/models/utilisateurModel";

export interface ValidationResult {
    isValid: boolean;
    errors: string[];
}

function isNonEmptyString(val: any): boolean {
    return typeof val === 'string' && val.trim().length > 0;
}

function validateId(id: any, fieldName: string, isRequired: boolean = false): string | null {
    if (isRequired && (id === undefined || id === null)) {
        return `Le champ ID ${fieldName} est obligatoire.`;
    }
    if (id !== undefined && id !== null && (typeof id !== 'number' || id <= 0 || !Number.isInteger(id))) {
        return `L'ID ${fieldName} doit être un entier positif.`;
    }
    return null;
}

/**
 * Validation IStatus
 * Optionnel: id
 */
export function validateStatus(data: Partial<IStatus>): ValidationResult {
    const errors: string[] = [];

    if (!data || typeof data !== 'object') {
        return { isValid: false, errors: ["Objet invalide."] };
    }

    const idErr = validateId(data.id, "du statut", false);
    if (idErr) errors.push(idErr);

    // Requis
    if (data.nom === undefined || !isNonEmptyString(data.nom)) {
        errors.push("Le nom est obligatoire.");
    } else if (data.nom.length > 255) {
        errors.push("Le nom ne doit pas dépasser 255 caractères.");
    }

    return { isValid: errors.length === 0, errors };
}

/**
 * Validation IPlateforme
 * Optionnel: id
 */
export function validatePlateforme(data: Partial<IPlateforme>): ValidationResult {
    const errors: string[] = [];

    if (!data || typeof data !== 'object') {
        return { isValid: false, errors: ["Objet invalide."] };
    }

    const idErr = validateId(data.id, "de la plateforme", false);
    if (idErr) errors.push(idErr);

    // Requis
    if (data.nom === undefined || !isNonEmptyString(data.nom)) {
        errors.push("Le nom est obligatoire.");
    } else if (data.nom.length > 255) {
        errors.push("Le nom ne doit pas dépasser 255 caractères.");
    }

    return { isValid: errors.length === 0, errors };
}

/**
 * Validation ITypeJeu
 * Optionnel: id
 */
export function validateTypeJeu(data: Partial<ITypeJeu>): ValidationResult {
    const errors: string[] = [];

    if (!data || typeof data !== 'object') {
        return { isValid: false, errors: ["Objet invalide."] };
    }

    const idErr = validateId(data.id, "du type de jeu", false);
    if (idErr) errors.push(idErr);

    // Requis
    if (data.nom === undefined || !isNonEmptyString(data.nom)) {
        errors.push("Le nom est obligatoire.");
    } else if (data.nom.length > 255) {
        errors.push("Le nom ne doit pas dépasser 255 caractères.");
    }

    return { isValid: errors.length === 0, errors };
}

/**
 * Validation IUtilisateur
 * Optionnel: id
 */
export function validateUtilisateur(data: Partial<IUtilisateur>): ValidationResult {
    const errors: string[] = [];

    if (!data || typeof data !== 'object') {
        return { isValid: false, errors: ["Objet invalide."] };
    }

    const idErr = validateId(data.id, "de l'utilisateur", false);
    if (idErr) errors.push(idErr);

    // Requis
    if (data.nom === undefined || !isNonEmptyString(data.nom)) {
        errors.push("Le nom est obligatoire.");
    } else if (data.nom.length > 500) {
        errors.push("Le nom ne doit pas dépasser 500 caractères.");
    }

    // Requis
    if (data.mot_de_passe === undefined || typeof data.mot_de_passe !== 'string' || data.mot_de_passe.length === 0) {
        errors.push("Le mot de passe est obligatoire.");
    } else if (data.mot_de_passe.length > 255) {
        errors.push("Le mot de passe ne doit pas dépasser 255 caractères.");
    }

    // Requis
    if (data.admin === undefined || typeof data.admin !== 'boolean') {
        errors.push("Le champ admin est obligatoire et doit être un booléen.");
    }

    return { isValid: errors.length === 0, errors };
}

/**
 * Validation IDeveloppeur
 * Optionnels: id, description, lieu_siege_social
 */
export function validateDeveloppeur(data: Partial<IDeveloppeur>): ValidationResult {
    const errors: string[] = [];
    const currentYear = new Date().getFullYear();

    if (!data || typeof data !== 'object') {
        return { isValid: false, errors: ["Objet invalide."] };
    }

    const idErr = validateId(data.id, "du développeur", false);
    if (idErr) errors.push(idErr);

    // Requis
    if (data.nom === undefined || !isNonEmptyString(data.nom)) {
        errors.push("Le nom est obligatoire.");
    } else if (data.nom.length > 500) {
        errors.push("Le nom ne doit pas dépasser 500 caractères.");
    }

    // Optionnel
    if (data.description !== undefined && data.description !== null && typeof data.description !== 'string') {
        errors.push("La description doit être une chaîne de caractères.");
    }

    // Requis
    if (data.annee_fondation === undefined) {
        errors.push("L'année de fondation est obligatoire.");
    } else if (typeof data.annee_fondation !== 'number' || !Number.isInteger(data.annee_fondation)) {
        errors.push("L'année de fondation doit être un entier.");
    } else if (data.annee_fondation < 0 || data.annee_fondation > currentYear) {
        errors.push(`L'année de fondation doit être entre 0 et l'année actuelle (${currentYear}).`);
    }

    // Optionnel
    if (data.lieu_siege_social !== undefined && data.lieu_siege_social !== null) {
        if (typeof data.lieu_siege_social !== 'string') errors.push("Le lieu doit être une chaîne de caractères.");
        else if (data.lieu_siege_social.length > 255) errors.push("Le lieu ne doit pas dépasser 255 caractères.");
    }

    // Requis
    const creerParErr = validateId(data.creer_par, "creer_par", true);
    if (creerParErr) errors.push(creerParErr);

    // Requis
    const statusErr = validateId(data.status, "status", true);
    if (statusErr) errors.push(statusErr);

    return { isValid: errors.length === 0, errors };
}

/**
 * Validation IEditeur
 * Optionnels: id, description
 */
export function validateEditeur(data: Partial<IEditeur>): ValidationResult {
    const errors: string[] = [];
    const currentYear = new Date().getFullYear();

    if (!data || typeof data !== 'object') {
        return { isValid: false, errors: ["Objet invalide."] };
    }

    const idErr = validateId(data.id, "de l'éditeur", false);
    if (idErr) errors.push(idErr);

    // Requis
    if (data.nom === undefined || !isNonEmptyString(data.nom)) {
        errors.push("Le nom est obligatoire.");
    } else if (data.nom.length > 500) {
        errors.push("Le nom ne doit pas dépasser 500 caractères.");
    }

    // Optionnel
    if (data.description !== undefined && data.description !== null && typeof data.description !== 'string') {
        errors.push("La description doit être une chaîne de caractères.");
    }

    // Requis
    if (data.annee_fondation === undefined) {
        errors.push("L'année de fondation est obligatoire.");
    } else if (typeof data.annee_fondation !== 'number' || !Number.isInteger(data.annee_fondation)) {
        errors.push("L'année de fondation doit être un entier.");
    } else if (data.annee_fondation < 0 || data.annee_fondation > currentYear) {
        errors.push(`L'année de fondation doit être entre 0 et l'année actuelle (${currentYear}).`);
    }

    // Requis
    const creerParErr = validateId(data.creer_par, "creer_par", true);
    if (creerParErr) errors.push(creerParErr);

    // Requis
    const statusErr = validateId(data.status, "status", true);
    if (statusErr) errors.push(statusErr);

    return { isValid: errors.length === 0, errors };
}

/**
 * Validation IJeux
 * Optionnels: id, description
 */
export function validateJeux(data: Partial<IJeux>): ValidationResult {
    const errors: string[] = [];

    if (!data || typeof data !== 'object') {
        return { isValid: false, errors: ["Objet invalide."] };
    }

    const idErr = validateId(data.id, "du jeu", false);
    if (idErr) errors.push(idErr);

    // Requis
    if (data.nom === undefined || !isNonEmptyString(data.nom)) {
        errors.push("Le nom est obligatoire.");
    } else if (data.nom.length > 500) {
        errors.push("Le nom ne doit pas dépasser 500 caractères.");
    }

    // Optionnel
    if (data.description !== undefined && data.description !== null && typeof data.description !== 'string') {
        errors.push("La description doit être une chaîne de caractères.");
    }

    // Requis
    if (data.note === undefined) {
        errors.push("La note est obligatoire.");
    } else if (typeof data.note !== 'number' || isNaN(data.note)) {
        errors.push("La note doit être un nombre.");
    } else {
        if (data.note < 0 || data.note > 9.9) errors.push("La note doit être entre 0.0 et 9.9.");
        const decimals = data.note.toString().split('.')[1];
        if (decimals && decimals.length > 1) errors.push("La note doit avoir maximum 1 décimale.");
    }

    // Requis
    const statusErr = validateId(data.status, "status", true);
    if (statusErr) errors.push(statusErr);

    // Requis
    if (data.date_de_sortie === undefined) {
        errors.push("La date de sortie est obligatoire.");
    } else {
        const parsedDate = new Date(data.date_de_sortie);
        if (isNaN(parsedDate.getTime())) errors.push("La date de sortie est invalide.");
    }

    // Requis
    const creerParErr = validateId(data.creer_par, "creer_par", true);
    if (creerParErr) errors.push(creerParErr);

    return { isValid: errors.length === 0, errors };
}

/**
 * Validation INote
 * Optionnels: id, description
 */
export function validateNote(data: Partial<INote>): ValidationResult {
    const errors: string[] = [];

    if (!data || typeof data !== 'object') {
        return { isValid: false, errors: ["Objet invalide."] };
    }

    const idErr = validateId(data.id, "de la note", false);
    if (idErr) errors.push(idErr);

    // Requis
    const creerParErr = validateId(data.creer_par, "creer_par", true);
    if (creerParErr) errors.push(creerParErr);

    // Requis
    const jeuErr = validateId(data.jeu, "jeu", true);
    if (jeuErr) errors.push(jeuErr);

    // Requis
    if (data.note === undefined) {
        errors.push("La note est obligatoire.");
    } else if (typeof data.note !== 'number' || isNaN(data.note)) {
        errors.push("La note doit être un nombre.");
    } else {
        if (data.note < 0 || data.note > 9.9) errors.push("La note doit être entre 0.0 et 9.9.");
        const decimals = data.note.toString().split('.')[1];
        if (decimals && decimals.length > 1) errors.push("La note doit avoir maximum 1 décimale.");
    }

    // Optionnel
    if (data.description !== undefined && data.description !== null && typeof data.description !== 'string') {
        errors.push("La description doit être une chaîne de caractères.");
    }

    return { isValid: errors.length === 0, errors };
}

/**
 * Validation des tables de jonction (Champs requis)
 */
export function validateDeveloppeurJeu(data: Partial<IDeveloppeurJeu>): ValidationResult {
    const errors: string[] = [];
    if (!data || typeof data !== 'object') return { isValid: false, errors: ["Objet invalide."] };
    
    const jeuErr = validateId(data.jeu, "jeu", true);
    if (jeuErr) errors.push(jeuErr);

    const devErr = validateId(data.developpeur, "developpeur", true);
    if (devErr) errors.push(devErr);

    return { isValid: errors.length === 0, errors };
}

export function validateEditeurJeu(data: Partial<IEditeurJeu>): ValidationResult {
    const errors: string[] = [];
    if (!data || typeof data !== 'object') return { isValid: false, errors: ["Objet invalide."] };

    const jeuErr = validateId(data.jeu, "jeu", true);
    if (jeuErr) errors.push(jeuErr);

    const editeurErr = validateId(data.editeur, "editeur", true);
    if (editeurErr) errors.push(editeurErr);

    return { isValid: errors.length === 0, errors };
}

export function validatePlateformeJeu(data: Partial<IPlateformeJeu>): ValidationResult {
    const errors: string[] = [];
    if (!data || typeof data !== 'object') return { isValid: false, errors: ["Objet invalide."] };

    const jeuErr = validateId(data.jeu, "jeu", true);
    if (jeuErr) errors.push(jeuErr);

    const plateformeErr = validateId(data.plateforme, "plateforme", true);
    if (plateformeErr) errors.push(plateformeErr);

    return { isValid: errors.length === 0, errors };
}

export function validateTypeJeuJeu(data: Partial<ITypeJeuJeu>): ValidationResult {
    const errors: string[] = [];
    if (!data || typeof data !== 'object') return { isValid: false, errors: ["Objet invalide."] };

    const jeuErr = validateId(data.jeu, "jeu", true);
    if (jeuErr) errors.push(jeuErr);

    const typeJeuErr = validateId(data.type_jeu, "type_jeu", true);
    if (typeJeuErr) errors.push(typeJeuErr);

    return { isValid: errors.length === 0, errors };
}