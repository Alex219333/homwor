import type { Category } from "../../domain/category/entity.js";
import type { NewCategory } from "../../domain/category/repository.js";

export interface CategoryServiceContract {
	getAll: () => Promise<Category[]>;
	createCategory: (data: NewCategory) => Promise<Category>;
}
