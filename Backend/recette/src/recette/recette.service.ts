import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Recette } from '../interface/recette.interface';
import { RecetteDto } from '../dto/recetteDto';

@Injectable()
export class RecetteService {
    constructor(
        @InjectModel('Recette') private readonly recetteModel: Model<Recette>,
    ) {}

    async create(recetteDto: RecetteDto): Promise<Recette> {
        const created = new this.recetteModel(recetteDto);
        return created.save();
    }

    async findAll(): Promise<Recette[]> {
        return this.recetteModel.find().exec();
    }

    async findOne(id: string): Promise<Recette> {
        const recette = await this.recetteModel.findById(id);
        if (!recette) {
            throw new NotFoundException('Recette not found');
        }
        return recette;
    }

    async update(id: string, recetteDto: RecetteDto): Promise<Recette> {
        const updated = await this.recetteModel.findByIdAndUpdate(id, recetteDto, { new: true });
        if (!updated) {
            throw new NotFoundException('Recette not found');
        }
        return updated;
    }

    async delete(id: string): Promise<{ deleted: boolean }> {
        const result = await this.recetteModel.findByIdAndDelete(id);
        if (!result) {
            throw new NotFoundException('Recette not found');
        }
        return { deleted: true };
    }
}
