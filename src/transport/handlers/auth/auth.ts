import type { AuthServiceContract } from "../../../services/auth/auth.types.js";
import { AUTH_ERRORS } from "../../../shared/constants/errors.js";
import {
	clearAuthCookies,
	getRefreshToken,
	setAuthCookies,
} from "../../cookies/auth-cookies.js";
import { isNonEmptyString } from "../../utils/validation.js";
import type { AuthHandlerContract } from "./auth.types.js";

export function createAuthHandler(
	service: AuthServiceContract,
): AuthHandlerContract {
	return {
		async register(req, res) {
			try {
				const { username, email, password } = req.body ?? {};

				if (
					!isNonEmptyString(username) ||
					!isNonEmptyString(email) ||
					!isNonEmptyString(password)
				) {
					res.status(422).json({ message: "Validation Error!" });
					return;
				}

				const user = await service.register({ username, email, password });
				res.status(201).json(user);
			} catch (error) {
				if (
					error instanceof Error &&
					error.message === AUTH_ERRORS.EMAIL_ALREADY_USED
				) {
					res.status(409).json({ message: "Email is already used!" });
					return;
				}
				res.status(500).json({ message: "Internal Server Error!" });
			}
		},

		async login(req, res) {
			try {
				const { email, password } = req.body ?? {};

				if (!isNonEmptyString(email) || !isNonEmptyString(password)) {
					res.status(422).json({ message: "Validation Error!" });
					return;
				}

				const result = await service.login({ email, password });

				setAuthCookies(res, result);
				res.status(200).json(result.user);
			} catch (error) {
				if (
					error instanceof Error &&
					error.message === AUTH_ERRORS.INVALID_CREDENTIALS
				) {
					res.status(401).json({ message: "Invalid email or password" });
					return;
				}
				res.status(500).json({ message: "Internal Server Error!" });
			}
		},

		async refresh(req, res) {
			const refreshToken = getRefreshToken(req);

			if (refreshToken === undefined) {
				res.status(401).json({ message: "Unauthorized" });
				return;
			}

			try {
				const tokens = await service.refresh(refreshToken);

				setAuthCookies(res, tokens);
				res.status(200).json({ message: "Tokens updated" });
			} catch (error) {
				if (
					error instanceof Error &&
					error.message === AUTH_ERRORS.INVALID_REFRESH_TOKEN
				) {
					clearAuthCookies(res);
					res.status(401).json({ message: "Unauthorized" });
					return;
				}
				res.status(500).json({ message: "Internal Server Error!" });
			}
		},

		async logout(req, res) {
			try {
				const refreshToken = getRefreshToken(req);

				if (refreshToken !== undefined) {
					await service.logout(refreshToken);
				}

				clearAuthCookies(res);
				res.status(200).json({ message: "Logged out" });
			} catch {
				res.status(500).json({ message: "Internal Server Error!" });
			}
		},

		async me(_req, res) {
			const userId = res.locals.userId;

			if (userId === undefined) {
				res.status(401).json({ message: "Unauthorized" });
				return;
			}

			try {
				const user = await service.me(userId);
				res.status(200).json(user);
			} catch {
				res.status(401).json({ message: "Unauthorized" });
			}
		},
	};
}
