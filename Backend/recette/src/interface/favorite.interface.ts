import { Document } from 'mongoose';

export interface Favorite extends Document {
    readonly userId: string;
    readonly recetteId: string;
    readonly dateAdded?: Date;
}