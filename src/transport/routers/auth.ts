import { type RequestHandler, Router } from "express";
import { AUTH_ROUTES } from "../../shared/constants/routes.js";
import type { AuthHandlerContract } from "../handlers/auth/auth.types.js";

export function createAuthRouter(
	authHandler: AuthHandlerContract,
	requireAuth: RequestHandler,
) {
	const authRouter = Router();

	authRouter.post(AUTH_ROUTES.REGISTER, authHandler.register);
	authRouter.post(AUTH_ROUTES.LOGIN, authHandler.login);
	authRouter.post(AUTH_ROUTES.REFRESH, authHandler.refresh);
	authRouter.post(AUTH_ROUTES.LOGOUT, authHandler.logout);

	authRouter.get(AUTH_ROUTES.ME, requireAuth, authHandler.me);

	return authRouter;
}
