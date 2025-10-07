import { Module } from '@nestjs/common';
import { IngrediensController } from './ingrediens.controller';
import { IngrediensService } from './ingrediens.service';
import { MongooseModule } from '@nestjs/mongoose';
import { Ingredient, IngredientSchema } from '../schema/ingredientSchema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: 'Ingredient', schema: IngredientSchema }]),

  ],
  controllers: [IngrediensController],
  providers: [IngrediensService]
})
export class IngrediensModule { }
