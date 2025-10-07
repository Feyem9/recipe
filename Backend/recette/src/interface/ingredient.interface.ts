import { Document } from 'mongoose';

export interface Ingredient extends Document {
    readonly name: string;
    readonly quantity: string;
    readonly unit?: string;
    readonly image?: string;
}