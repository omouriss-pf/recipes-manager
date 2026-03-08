import { Injectable, Scope } from '@nestjs/common';
import { Recipe } from 'src/recipes-domain/recipe/recipe.entity';
import { RecipeRepository } from 'src/recipes-domain/recipe/recipe-repository';

@Injectable({ scope: Scope.TRANSIENT })
export class RecipesService implements RecipeRepository {

    private readonly recipes: Recipe[] = [];

    findAll(): Promise<Recipe[]> {
        return Promise.resolve(this.recipes);
    }
    findOne(id: string): Promise<Recipe | undefined> {
        return Promise.resolve(this.recipes.find((recipe) => recipe.getId() === id));
    }
    update(id: string, recipe: Recipe): Promise<Recipe> {
        const index = this.recipes.findIndex((recipe) => recipe.getId() === id);

        this.recipes[index] = recipe;

        return Promise.resolve(recipe);
    }
    delete(id: string): Promise<void> {
        const index = this.recipes.findIndex((recipe) => recipe.getId() === id);

        this.recipes.splice(index, 1);
        return Promise.resolve();
    }

    create(recipe: Recipe) {
        this.recipes.push(recipe);
        return Promise.resolve(recipe);
    }
}
