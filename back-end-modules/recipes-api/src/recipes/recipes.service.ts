import { Injectable, Scope } from '@nestjs/common';
import { Recipe } from 'recipes-domain/recipe/recipe.entity';
import { RecipeRepository } from 'recipes-domain/recipe/recipe-repository';

@Injectable({ scope: Scope.TRANSIENT })
export class RecipesService implements RecipeRepository {
    findAll(): Promise<Recipe[]> {
        throw new Error('Method not implemented.');
    }
    findOne(id: string): Promise<Recipe> {
        throw new Error('Method not implemented.');
    }
    update(id: string, recipe: Recipe): Promise<Recipe> {
        throw new Error('Method not implemented.');
    }
    delete(id: string): Promise<void> {
        throw new Error('Method not implemented.');
    }
    private readonly recipes: Recipe[] = [];

    create(recipe: Recipe) {
        this.recipes.push(recipe);
        return Promise.resolve(recipe);
    }
}
