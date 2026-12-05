import { type RequestHandler, Router } from "express";
import { POST_ROUTES } from "../../shared/constants/routes.js";
import type { PostHandlerContract } from "../handlers/post/post.types.js";
import { validate } from "../middlewares/validate.js";
import { idParamsSchema } from "../schemas/common.js";
import { createPostSchema, postsQuerySchema } from "../schemas/post.js";

export function createPostRouter(
	postHandler: PostHandlerContract,
	requireAuth: RequestHandler,
) {
	const postRouter = Router();

	postRouter.get(
		POST_ROUTES.ROOT,
		validate({ query: postsQuerySchema }),
		postHandler.getAll,
	);
	postRouter.get(
		POST_ROUTES.BY_ID,
		validate({ params: idParamsSchema }),
		postHandler.getById,
	);
	postRouter.post(
		POST_ROUTES.ROOT,
		requireAuth,
		validate({ body: createPostSchema }),
		postHandler.createPost,
	);

	return postRouter;
}
