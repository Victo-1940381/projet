

export interface IJeux   {
    id?: number; // @PK
    nom: string;
    description?: string;
    note: number;
    status: number;
    date_de_sortie: Date | string;
    creer_par: number;
}