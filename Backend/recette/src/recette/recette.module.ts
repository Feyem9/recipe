import { Module } from '@nestjs/common';
import { RecetteController } from './recette.controller';
import { RecetteService } from './recette.service';
import { MongooseModule } from '@nestjs/mongoose';
import { Recette, RecetteSchema } from '../schema/recetteSchema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: 'Recette', schema: RecetteSchema }]),

  ],
  controllers: [RecetteController],
  providers: [RecetteService]
})
export class RecetteModule { }
