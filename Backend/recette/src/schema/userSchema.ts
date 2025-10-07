import * as mongoose from 'mongoose';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';



export type UserDocument = User & Document;

@Schema({ timestamps: true })
export class User extends Document {
    @Prop({ required: true })
    name: string;

    @Prop({ unique: [true, 'duplicate email entered'], required: true })
    email: string;

    @Prop({ required: true })
    password: string;

    @Prop({ required: true })
    contact: string;

    @Prop()
    image?: string;
}

export const UserSchema = SchemaFactory.createForClass(User);