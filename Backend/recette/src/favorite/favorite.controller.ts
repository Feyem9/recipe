import { Controller, Post, Body, Get, Param, Delete } from '@nestjs/common';
import { FavoriteService } from './favorite.service';
import { FavoriteDto } from '../dto/favoriteDto';

@Controller('favorite')
export class FavoriteController {
    constructor(private readonly favoriteService: FavoriteService) { }

    @Post()
    async create(@Body() favoriteDto: FavoriteDto) {
        return this.favoriteService.create(favoriteDto);
    }

    @Get()
    async findAll() {
        return this.favoriteService.findAll();
    }

    @Get(':id')
    async findOne(@Param('id') id: string) {
        return this.favoriteService.findOne(id);
    }

    @Delete(':id')
    async delete(@Param('id') id: string) {
        return this.favoriteService.delete(id);
    }
}
