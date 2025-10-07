import { Controller, Post, Body, Get, Param, Put, Delete } from '@nestjs/common';
import { RecetteService } from './recette.service';
import { RecetteDto } from '../dto/recetteDto';

@Controller('recette')
export class RecetteController {
    constructor(private readonly recetteService: RecetteService) {}

    @Post()
    async create(@Body() recetteDto: RecetteDto) {
        return this.recetteService.create(recetteDto);
    }

    @Get()
    async findAll() {
        return this.recetteService.findAll();
    }

    @Get(':id')
    async findOne(@Param('id') id: string) {
        return this.recetteService.findOne(id);
    }

    @Put(':id')
    async update(@Param('id') id: string, @Body() recetteDto: RecetteDto) {
        return this.recetteService.update(id, recetteDto);
    }

    @Delete(':id')
    async delete(@Param('id') id: string) {
        return this.recetteService.delete(id);
    }
}
