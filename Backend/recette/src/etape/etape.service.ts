import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Etape } from '../interface/etape.interface';
import { EtapeDto } from '../dto/etapeDto';

@Injectable()
export class EtapeService {
    constructor(
        @InjectModel('Etape') private readonly etapeModel: Model<Etape>,
    ) {}

    async create(etapeDto: EtapeDto): Promise<Etape> {
        const created = new this.etapeModel(etapeDto);
        return created.save();
    }

    async findAll(): Promise<Etape[]> {
        return this.etapeModel.find().exec();
    }

    async findOne(id: string): Promise<Etape> {
        const etape = await this.etapeModel.findById(id);
        if (!etape) {
            throw new NotFoundException('Etape not found');
        }
        return etape;
    }
}
