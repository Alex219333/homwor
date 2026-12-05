import type { Category } from "./entity.js";

export type NewCategory = Omit<Category, "id">;

export interface CategoryRepositoryContract {
	getAll: () => Promise<Category[]>;
	createCategory: (data: NewCategory) => Promise<Category>;
}
