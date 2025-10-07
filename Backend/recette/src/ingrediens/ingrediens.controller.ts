import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { IngredientDto } from 'src/dto/ingredientDto';
import { IngrediensService } from './ingrediens.service';

@Controller('ingrediens')
export class IngrediensController {
    constructor(private readonly ingredientService: IngrediensService) { }

    @Post()
    async create(@Body() ingredientDto: IngredientDto) {
        return this.ingredientService.create(ingredientDto);
    }

    @Get()
    async findAll() {
        return this.ingredientService.findAll();
    }

    @Get(':id')
    async findOne(@Param('id') id: string) {
        return this.ingredientService.findOne(id);
    }
}
