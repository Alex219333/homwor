import { config } from "./config.js";
import { createTokenHasher } from "./lib/jwt.js";
import { createPasswordHasher } from "./lib/password.js";
import { createDb } from "./prisma/db.js";
import { createCategoryRepository } from "./repositories/category.js";
import { createPostRepository } from "./repositories/post.js";
import { createRefreshSessionRepository } from "./repositories/refresh-session.js";
import { createUserRepository } from "./repositories/user.js";
import { createAuthService } from "./services/auth/auth.js";
import { createCategoryService } from "./services/category/category.js";
import { createPostService } from "./services/post/post.js";
import { createAuthHandler } from "./transport/handlers/auth/auth.js";
import { createCategoryHandler } from "./transport/handlers/category/category.js";
import { createPostHandler } from "./transport/handlers/post/post.js";
import { createRequireAuth } from "./transport/middlewares/require-auth.js";

// тут складаємо залежності: db -> repositories -> services -> handlers
export function createContainer() {
	const db = createDb(config.databaseUrl);
	const passwordHasher = createPasswordHasher(config.passwordPepper);
	const tokenHasher = createTokenHasher({
		accessSecret: config.jwtAccessSecret,
		refreshSecret: config.jwtRefreshSecret,
		accessTtlMs: config.accessTokenTtlMs,
		refreshTtlMs: config.refreshTokenTtlMs,
	});

	const userRepository = createUserRepository(db);
	const refreshSessionRepository = createRefreshSessionRepository(db);
	const postRepository = createPostRepository(db);
	const categoryRepository = createCategoryRepository(db);

	const authService = createAuthService({
		repository: userRepository,
		refreshSessionRepository,
		passwordHasher,
		tokenHasher,
		refreshTokenTtlMs: config.refreshTokenTtlMs,
	});
	const postService = createPostService(postRepository);
	const categoryService = createCategoryService(categoryRepository);

	return {
		authHandler: createAuthHandler(authService),
		postHandler: createPostHandler(postService),
		categoryHandler: createCategoryHandler(categoryService),
		requireAuth: createRequireAuth(tokenHasher.verifyAccessToken),
	};
}

export type Container = ReturnType<typeof createContainer>;
