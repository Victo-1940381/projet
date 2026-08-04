

export interface INote  {
    id?: number; // @PK
    creer_par: number;
    jeu: number;
    note: number;
    description?: string;
}