import type { RequestHandler } from "express";
import { getAccessToken } from "../cookies/auth-cookies.js";

export function createRequireAuth(
	verifyAccessToken: (token: string) => number,
): RequestHandler {
	return (req, res, next) => {
		const token = getAccessToken(req);

		if (token === undefined) {
			res.status(401).json({ message: "Unauthorized" });
			return;
		}

		try {
			res.locals.userId = verifyAccessToken(token);
			next();
		} catch {
			res.status(401).json({ message: "Unauthorized" });
		}
	};
}
