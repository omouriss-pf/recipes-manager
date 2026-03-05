import { Recipe } from "./recipe.entity";

export interface RecipeRepository {
    create(recipe: Recipe): Promise<Recipe>;
    findAll(): Promise<Recipe[]>;
    findOne(id: string): Promise<Recipe>;
    update(id: string, recipe: Recipe): Promise<Recipe>;
    delete(id: string): Promise<void>;
}
