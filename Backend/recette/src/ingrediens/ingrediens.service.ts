import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { IngredientDto } from 'src/dto/ingredientDto';
import { Ingredient } from 'src/interface/ingredient.interface';

@Injectable()
export class IngrediensService {
    constructor(
        @InjectModel('Ingredient') private readonly ingredientModel: Model<Ingredient>,
    ) { }

    async create(ingredientDto: IngredientDto): Promise<Ingredient> {
        const created = new this.ingredientModel(ingredientDto);
        return created.save();
    }

    async findAll(): Promise<Ingredient[]> {
        return this.ingredientModel.find().exec();
    }

    async findOne(id: string): Promise<Ingredient> {
        const ingredient = await this.ingredientModel.findById(id);
        if (!ingredient) {
            throw new NotFoundException('Ingredient not found');
        }
        return ingredient;
    }

}
