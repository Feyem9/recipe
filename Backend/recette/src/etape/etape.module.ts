import { Module } from '@nestjs/common';
import { EtapeController } from './etape.controller';
import { EtapeService } from './etape.service';
import { MongooseModule } from '@nestjs/mongoose';
import { Etape, EtapeSchema } from '../schema/etapeSchema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: 'Etape', schema: EtapeSchema }]),
  ],
  controllers: [EtapeController],
  providers: [EtapeService]
})
export class EtapeModule { }
