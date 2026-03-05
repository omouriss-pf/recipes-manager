import { Body, Controller, Post } from '@nestjs/common';
import { RecipesService } from './recipes.service';
import { Recipe } from 'recipes-domain/recipe/recipe.entity';

@Controller('recipes')
export class RecipesController {
    constructor(private readonly recipesService: RecipesService) { }

    @Post()
    create(@Body() recipe: Recipe): Promise<Recipe> {
        return this.recipesService.create(recipe);
    }
}
