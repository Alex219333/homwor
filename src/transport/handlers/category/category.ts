import type { CategoryServiceContract } from "../../../services/category/category.types.js";
import { CATEGORY_ERRORS } from "../../../shared/constants/errors.js";
import type { CategoryHandlerContract } from "./category.types.js";

export function createCategoryHandler(
	service: CategoryServiceContract,
): CategoryHandlerContract {
	return {
		async getAll(_req, res) {
			try {
				const categories = await service.getAll();
				res.status(200).json(categories);
			} catch {
				res.status(500).json({ message: "Internal Server Error!" });
			}
		},

		async createCategory(req, res) {
			try {
				const category = await service.createCategory(req.body);
				res.status(201).json(category);
			} catch (error) {
				if (
					error instanceof Error &&
					error.message === CATEGORY_ERRORS.CATEGORY_ALREADY_EXISTS
				) {
					res.status(409).json({ message: "Category already exists!" });
					return;
				}
				res.status(500).json({ message: "Internal Server Error!" });
			}
		},
	};
}
