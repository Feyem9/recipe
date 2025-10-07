import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type RecetteDocument = Recette & Document;

@Schema({ timestamps: true })
export class Recette extends Document {
    @Prop({ required: true })
    name: string;

    @Prop()
    description?: string;

    @Prop()
    tempsPreparation: number;

    @Prop()
    tempsCuisson: number

    @Prop({ required: true })
    categorieId: string;

    @Prop({ type: [String], required: true })
    ingredients: string[];

    @Prop({ type: [String], required: true })
    etapes: string[];

    @Prop()
    image?: string;

    @Prop({ required: true })
    createdBy: string;

    @Prop()
    difficulty?: string;

    @Prop()
    servings?: number;

    @Prop({ type: Object })
    nutrition?: {
        calories?: number;
        protein?: number;
        carbs?: number;
        fat?: number;
    };

    @Prop({ type: [String] })
    dietaryTags?: string[];

    @Prop()
    cuisine?: string;

    @Prop({ type: [String] })
    allergens?: string[];
}

export const RecetteSchema = SchemaFactory.createForClass(Recette);