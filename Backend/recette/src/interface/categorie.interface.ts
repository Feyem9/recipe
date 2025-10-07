import { Document } from 'mongoose';

export interface Categorie extends Document {
    readonly name: string;
    readonly description?: string;
    readonly image?: string;
}