import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type FavoriteDocument = Favorite & Document;

@Schema({ timestamps: true })
export class Favorite extends Document {
    @Prop({ required: true })
    userId: string;

    @Prop({ required: true })
    recetteId: string;

    @Prop()
    dateAdded?: Date;
}

export const FavoriteSchema = SchemaFactory.createForClass(Favorite);