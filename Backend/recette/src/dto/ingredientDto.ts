import { IsNotEmpty, IsString, IsOptional } from 'class-validator';

export class IngredientDto {
    @IsNotEmpty()
    @IsString()
    readonly name: string;

    @IsNotEmpty()
    @IsString()
    readonly quantity: string;

    @IsOptional()
    @IsString()
    readonly unit?: string;

    @IsOptional()
    @IsString()
    readonly image?: string;
}