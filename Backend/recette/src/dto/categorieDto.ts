import { IsNotEmpty, IsString, IsOptional } from 'class-validator';

export class CategorieDto {
    @IsNotEmpty()
    @IsString()
    readonly name: string;

    @IsOptional()
    @IsString()
    readonly description?: string;

    @IsOptional()
    @IsString()
    readonly image?: string;
}