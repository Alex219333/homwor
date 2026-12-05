import type { CategoryRepositoryContract } from "../domain/category/repository.js";
import type { Database } from "../prisma/db.js";
import { CATEGORY_ERRORS } from "../shared/constants/errors.js";

const UNIQUE_VIOLATION = "23505";

export function createCategoryRepository(
	db: Database,
): CategoryRepositoryContract {
	return {
		async getAll() {
			return db.orm.public.Category.orderBy((category) =>
				category.id.asc(),
			).all();
		},

		async createCategory(data) {
			try {
				return await db.orm.public.Category.create(data);
			} catch (error) {
				if (
					error instanceof Error &&
					"sqlState" in error &&
					error.sqlState === UNIQUE_VIOLATION
				) {
					throw new Error(CATEGORY_ERRORS.CATEGORY_ALREADY_EXISTS);
				}
				throw error;
			}
		},
	};
}
