import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type IngredientDocument = Ingredient & Document;

@Schema({ timestamps: true })
export class Ingredient extends Document {
    @Prop({ required: true })
    name: string;

    @Prop({ required: true })
    quantity: string;

    @Prop()
    unit?: string;

    @Prop()
    image?: string;
}

export const IngredientSchema = SchemaFactory.createForClass(Ingredient);