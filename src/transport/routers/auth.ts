import { type RequestHandler, Router } from "express";
import { AUTH_ROUTES } from "../../shared/constants/routes.js";
import type { AuthHandlerContract } from "../handlers/auth/auth.types.js";
import { validate } from "../middlewares/validate.js";
import { loginSchema, registerSchema } from "../schemas/auth.js";

export function createAuthRouter(
	authHandler: AuthHandlerContract,
	requireAuth: RequestHandler,
) {
	const authRouter = Router();

	authRouter.post(
		AUTH_ROUTES.REGISTER,
		validate({ body: registerSchema }),
		authHandler.register,
	);
	authRouter.post(
		AUTH_ROUTES.LOGIN,
		validate({ body: loginSchema }),
		authHandler.login,
	);
	authRouter.post(AUTH_ROUTES.REFRESH, authHandler.refresh);
	authRouter.post(AUTH_ROUTES.LOGOUT, authHandler.logout);

	authRouter.get(AUTH_ROUTES.ME, requireAuth, authHandler.me);

	return authRouter;
}
