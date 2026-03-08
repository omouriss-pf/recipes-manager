export class Recipe {
    private readonly _id: string;
    private _name: string;
    private _description: string;
    private _ingredients: string[];

    constructor(name: string, description: string, ingredients: string[]) {
        this._id = crypto.randomUUID();
        this._name = name;
        this._description = description;
        this._ingredients = ingredients;
    }

    getId(): string {
        return this._id;
    }

    getName(): string {
        return this._name;
    }

    getDescription(): string {
        return this._description;
    }

    getIngredients(): string[] {
        return this._ingredients;
    }

    changeName(name: string): void {
        this._name = name;
    }

    changeDescription(description: string): void {
        this._description = description;
    }

    changeIngredients(ingredients: string[]): void {
        this._ingredients = ingredients;
    }
}
