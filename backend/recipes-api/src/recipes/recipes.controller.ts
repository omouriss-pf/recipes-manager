import { Body, Controller, Delete, Get, HttpCode, HttpStatus, NotFoundException, Param, Post, Put, Res } from '@nestjs/common';
import { RecipesService } from './recipes.service';
import { Recipe } from 'src/recipes-domain/recipe/recipe.entity';
import { CreateRecipeDto, UpdateRecipeDto } from './dto/recipe.dto';
import type { RecipeDetailsDto, RecipeInfoDto } from './dto/recipe.dto';
import type { Response } from 'express';

@Controller('recipes')
export class RecipesController {
    constructor(private readonly recipesService: RecipesService) { }

    @Post()
    create(@Body() recipe: CreateRecipeDto): void {


        const recipeEntity = new Recipe(recipe.name, recipe.description, recipe.ingredients);
        this.recipesService.create(recipeEntity);
    }

    @Get()
    @HttpCode(HttpStatus.OK)
    async findAll(@Res() res: Response): Promise<Response<RecipeInfoDto[]>> {
        const recipes = await this.recipesService.findAll();
        if (recipes.length === 0) {
            return res.status(HttpStatus.NO_CONTENT).json();
        }
        const recipeInfos = recipes.map(recipe => ({ id: recipe.getId(), name: recipe.getName() }));
        return res.status(HttpStatus.OK).json(recipeInfos);
    }

    @Get(':id')
    async findOne(@Param('id') id: string): Promise<RecipeDetailsDto> {
        const recipe = await this.recipesService.findOne(id);
        if (!recipe) {
            throw new NotFoundException(`Recipe with id ${id} not found`);
        }
        return { id: recipe.getId(), name: recipe.getName(), description: recipe.getDescription(), ingredients: recipe.getIngredients() };
    }

    @Put(':id')
    async update(@Param('id') id: string, @Body() recipe: UpdateRecipeDto): Promise<void> {
        const recipeToUpdate = await this.recipesService.findOne(id);
        if (!recipeToUpdate) {
            throw new NotFoundException(`Recipe with id ${id} not found`);
        }

        recipeToUpdate.changeName(recipe.name);
        recipeToUpdate.changeDescription(recipe.description);
        recipeToUpdate.changeIngredients(recipe.ingredients);

        await this.recipesService.update(id, recipeToUpdate);
    }

    @Delete(':id')
    async delete(@Param('id') id: string): Promise<void> {
        const recipeToDelete = await this.recipesService.findOne(id);
        if (!recipeToDelete) {
            throw new NotFoundException(`Recipe with id ${id} not found`);
        }
        return this.recipesService.delete(id);
    }
}
