import { Document } from 'mongoose';

export interface Recette extends Document {
    readonly name: string;
    readonly description?: string;
    readonly tempsPreparation: number; // in minutes
    readonly tempsCuisson: number; // in minutes
    readonly categorie: string; // categorie ID
    readonly ingredients: string[]; // array of ingredient IDs
    readonly etapes: string[]; // array of etape IDs
    readonly image?: string;
    readonly createdBy: string; // user ID
    readonly createdAt?: Date;
}