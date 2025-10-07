import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type EtapeDocument = Etape & Document;

@Schema({ timestamps: true })
export class Etape extends Document {
    @Prop({ required: true })
    numero: number;

    @Prop({ required: true })
    description: string;

    @Prop()
    image?: string;
}

export const EtapeSchema = SchemaFactory.createForClass(Etape);