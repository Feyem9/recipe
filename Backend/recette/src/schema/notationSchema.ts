import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type NotationDocument = Notation & Document;

@Schema({ timestamps: true })
export class Notation extends Document {
    @Prop({ required: true })
    userId: string;

    @Prop({ required: true })
    recetteId: string;

    @Prop({ required: true })
    note: number;

    @Prop()
    commentaire?: string;
}

export const NotationSchema = SchemaFactory.createForClass(Notation);