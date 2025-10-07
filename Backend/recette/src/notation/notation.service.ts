import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Notation } from '../interface/notation.interface';
import { NotationDto } from '../dto/notationDto';

@Injectable()
export class NotationService {
    constructor(
        @InjectModel('Notation') private readonly notationModel: Model<Notation>,
    ) {}

    async create(notationDto: NotationDto): Promise<Notation> {
        const created = new this.notationModel(notationDto);
        return created.save();
    }

    async findAll(): Promise<Notation[]> {
        return this.notationModel.find().exec();
    }

    async findOne(id: string): Promise<Notation> {
        const notation = await this.notationModel.findById(id);
        if (!notation) {
            throw new NotFoundException('Notation not found');
        }
        return notation;
    }
}
