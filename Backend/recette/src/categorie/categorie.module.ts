import { Module } from '@nestjs/common';
import { CategorieController } from './categorie.controller';
import { CategorieService } from './categorie.service';
import { MongooseModule } from '@nestjs/mongoose';
import { Categorie, CategorieSchema } from '../schema/categorieSchema';

@Module({
  imports: [
    // If Categorie has a schema, import MongooseModule.forFeature here
    MongooseModule.forFeature([{ name: 'Categorie', schema: CategorieSchema }]),
  ],
  controllers: [CategorieController],
  providers: [CategorieService]
})
export class CategorieModule { }
