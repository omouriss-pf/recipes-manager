import { IsNotEmpty } from 'class-validator';

export class CreateRecipeDto {
    @IsNotEmpty()
    readonly name: string;

    readonly description: string;
    readonly ingredients: string[];
}

export class UpdateRecipeDto {
    @IsNotEmpty()
    readonly name: string;
    readonly description: string;
    readonly ingredients: string[];
}

export interface RecipeDetailsDto {
    readonly id: string;
    readonly name: string;
    readonly description: string;
    readonly ingredients: string[];
}

export interface RecipeInfoDto {
    readonly id: string;
    readonly name: string;
}