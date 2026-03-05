export class Recipe {
    readonly id: string;
    readonly name: string;
    readonly description: string;
    readonly ingredients: string[];

    constructor(id: string, name: string, description: string, ingredients: string[]) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.ingredients = ingredients;
    }
}
