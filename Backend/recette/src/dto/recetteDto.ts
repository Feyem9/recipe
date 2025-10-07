import { IsNotEmpty, IsString, IsOptional, IsArray } from 'class-validator';

export class RecetteDto {
    @IsNotEmpty()
    @IsString()
    readonly name: string;

    @IsOptional()
    @IsString()
    readonly description?: string;

    @IsNotEmpty()
    readonly tempsPreparation: number; // in minutes

    @IsNotEmpty()
    readonly tempsCuisson: number; // in minutes

    @IsNotEmpty()
    @IsString()
    readonly categorieId: string;

    @IsNotEmpty()
    @IsArray()
    readonly ingredients: string[];

    @IsNotEmpty()
    @IsArray()
    readonly etapes: string[];

    @IsOptional()
    @IsString()
    readonly image?: string;

    @IsNotEmpty()
    @IsString()
    readonly createdBy: string;

    @IsOptional()
    readonly createdAt?: Date;
}