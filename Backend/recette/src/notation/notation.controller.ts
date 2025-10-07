import { Controller, Post, Body, Get, Param } from '@nestjs/common';
import { NotationService } from './notation.service';
import { NotationDto } from '../dto/notationDto';

@Controller('notation')
export class NotationController {
    constructor(private readonly notationService: NotationService) {}

    @Post()
    async create(@Body() notationDto: NotationDto) {
        return this.notationService.create(notationDto);
    }

    @Get()
    async findAll() {
        return this.notationService.findAll();
    }

    @Get(':id')
    async findOne(@Param('id') id: string) {
        return this.notationService.findOne(id);
    }
}
