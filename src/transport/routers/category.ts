import { type RequestHandler, Router } from "express";
import { CATEGORY_ROUTES } from "../../shared/constants/routes.js";
import type { CategoryHandlerContract } from "../handlers/category/category.types.js";
import { validate } from "../middlewares/validate.js";
import { createCategorySchema } from "../schemas/category.js";

export function createCategoryRouter(
	categoryHandler: CategoryHandlerContract,
	requireAuth: RequestHandler,
) {
	const categoryRouter = Router();

	categoryRouter.get(CATEGORY_ROUTES.ROOT, categoryHandler.getAll);
	categoryRouter.post(
		CATEGORY_ROUTES.ROOT,
		requireAuth,
		validate({ body: createCategorySchema }),
		categoryHandler.createCategory,
	);

	return categoryRouter;
}
