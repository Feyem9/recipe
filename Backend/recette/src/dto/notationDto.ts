import { IsNotEmpty, IsString, IsOptional, IsInt, Min, Max } from 'class-validator';

export class NotationDto {
    @IsNotEmpty()
    @IsString()
    readonly userId: string;

    @IsNotEmpty()
    @IsString()
    readonly recetteId: string;

    @IsNotEmpty()
    @IsInt()
    @Min(0)
    @Max(5)
    readonly note: number;

    @IsOptional()
    @IsString()
    readonly commentaire?: string;
}