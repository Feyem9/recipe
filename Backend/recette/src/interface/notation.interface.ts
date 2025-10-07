import { Document } from 'mongoose';

export interface Notation extends Document {
    readonly userId: string;
    readonly recetteId: string;
    readonly note: number;
    readonly commentaire?: string;
}