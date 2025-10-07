import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Categorie } from '../interface/categorie.interface';
import { CategorieDto } from '../dto/categorieDto';

@Injectable()
export class CategorieService {
    constructor(
        @InjectModel('Categorie') private readonly categorieModel: Model<Categorie>,
    ) { }

    async create(categorieDto: CategorieDto): Promise<Categorie> {
        const existing = await this.categorieModel.findOne({ name: categorieDto.name });
        if (existing) {
            throw new ConflictException('Category already exists');
        }
        const created = new this.categorieModel(categorieDto);
        return created.save();
    }

    async findAll(): Promise<Categorie[]> {
        return this.categorieModel.find().exec();
    }

    async findOne(id: string): Promise<Categorie> {
        const categorie = await this.categorieModel.findById(id);
        if (!categorie) {
            throw new NotFoundException('Category not found');
        }
        return categorie;
    }

    async update(id: string): Promise<Categorie> {
        // const categorie = await this.categorieModel.findByIdAndUpdate(id);
        // if(!categorie){
        //     throw new NotFoundException('Category not found');
        // }

        return

    }
}
