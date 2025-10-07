import { Document } from 'mongoose';

export interface Etape extends Document {
    readonly numero: number;
    readonly description: string;
    readonly image?: string;
}