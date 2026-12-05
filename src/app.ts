import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import { config } from "./config.js";
import type { Container } from "./container.js";
import { ROUTES } from "./shared/constants/routes.js";
import { createAuthRouter } from "./transport/routers/auth.js";
import { createCategoryRouter } from "./transport/routers/category.js";
import { createPostRouter } from "./transport/routers/post.js";

// тільки налаштування express: middleware і роутери
export function createApp(container: Container) {
	const app = express();

	app.use(cookieParser());
	app.use(
		cors({
			origin: config.corsOrigin,
			credentials: true,
		}),
	);
	app.use(express.json());

	app.use(
		ROUTES.AUTH,
		createAuthRouter(container.authHandler, container.requireAuth),
	);
	app.use(
		ROUTES.POSTS,
		createPostRouter(container.postHandler, container.requireAuth),
	);

	app.use(
		ROUTES.CATEGORIES,
		createCategoryRouter(container.categoryHandler, container.requireAuth),
	);

	return app;
}
