import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Favorite } from '../interface/favorite.interface';
import { FavoriteDto } from '../dto/favoriteDto';

@Injectable()
export class FavoriteService {
    constructor(
        @InjectModel('Favorite') private readonly favoriteModel: Model<Favorite>,
    ) { }

    async create(favoriteDto: FavoriteDto): Promise<Favorite> {
        const created = new this.favoriteModel(favoriteDto);
        return created.save();
    }

    async findAll(): Promise<Favorite[]> {
        return this.favoriteModel.find().exec();
    }

    async findOne(id: string): Promise<Favorite> {
        const favorite = await this.favoriteModel.findById(id);
        if (!favorite) {
            throw new NotFoundException('Favorite not found');
        }
        return favorite;
    }

    async delete(id: string): Promise<Favorite> {
        const deleted = await this.favoriteModel.findByIdAndDelete(id);
        if (!deleted) {
            throw new NotFoundException('Favorite not found');
        }
        return deleted;
    }
}
