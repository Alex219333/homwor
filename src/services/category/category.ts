import type { CategoryRepositoryContract } from "../../domain/category/repository.js";
import type { CategoryServiceContract } from "./category.types.js";

export function createCategoryService(
	repository: CategoryRepositoryContract,
): CategoryServiceContract {
	return {
		async getAll() {
			return repository.getAll();
		},

		async createCategory(data) {
			return repository.createCategory({ name: data.name.trim() });
		},
	};
}
