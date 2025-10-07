import { IsNotEmpty, IsString, IsOptional } from 'class-validator';

export class FavoriteDto {
    @IsNotEmpty()
    @IsString()
    readonly userId: string;

    @IsNotEmpty()
    @IsString()
    readonly recetteId: string;

    @IsOptional()
    readonly dateAdded?: Date;
}