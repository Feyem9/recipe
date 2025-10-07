import { Controller, Post, Body, Get, Param } from '@nestjs/common';
import { EtapeService } from './etape.service';
import { EtapeDto } from '../dto/etapeDto';

@Controller('etape')
export class EtapeController {
    constructor(private readonly etapeService: EtapeService) {}

    @Post()
    async create(@Body() etapeDto: EtapeDto) {
        return this.etapeService.create(etapeDto);
    }

    @Get()
    async findAll() {
        return this.etapeService.findAll();
    }

    @Get(':id')
    async findOne(@Param('id') id: string) {
        return this.etapeService.findOne(id);
    }
}
