import { Controller, Post, Body, Get, Param, Put } from '@nestjs/common';
import { CategorieService } from './categorie.service';
import { CategorieDto } from '../dto/categorieDto';

@Controller('categorie')
export class CategorieController {
    constructor(private readonly categorieService: CategorieService) { }

    @Post()
    async create(@Body() categorieDto: CategorieDto) {
        return this.categorieService.create(categorieDto);
    }

    @Get()
    async findAll() {
        return this.categorieService.findAll();
    }

    @Get(':id')
    async findOne(@Param('id') id: string) {
        return this.categorieService.findOne(id);
    }

    @Put('/id')
    async update(@Param('id') id: string) {
        return this.categorieService.update;
    }
}
