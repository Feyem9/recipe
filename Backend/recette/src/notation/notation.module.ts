import { Module } from '@nestjs/common';
import { NotationController } from './notation.controller';
import { NotationService } from './notation.service';
import { MongooseModule } from '@nestjs/mongoose';
import { Notation, NotationSchema } from '../schema/notationSchema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: 'Notation', schema: NotationSchema }]),
  ],
  controllers: [NotationController],
  providers: [NotationService]
})
export class NotationModule { }
