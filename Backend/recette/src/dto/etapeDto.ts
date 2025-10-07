import { IsNotEmpty, IsString, IsOptional, IsInt, Min } from 'class-validator';

export class EtapeDto {
    @IsNotEmpty()
    @IsInt()
    @Min(1)
    readonly numero: number;

    @IsNotEmpty()
    @IsString()
    readonly description: string;

    @IsOptional()
    @IsString()
    readonly image?: string;
}