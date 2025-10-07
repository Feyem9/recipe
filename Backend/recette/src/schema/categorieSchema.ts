import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type CategorieDocument = Categorie & Document;

@Schema({ timestamps: true })
export class Categorie extends Document {
    @Prop({ required: true })
    name: string;

    @Prop()
    description?: string;

    @Prop()
    image?: string;
}

export const CategorieSchema = SchemaFactory.createForClass(Categorie);