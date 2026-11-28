import type { CookieOptions, Request, Response } from "express";
import { config } from "../../config.js";
import type { AuthTokens } from "../../services/auth/auth.types.js";
import { COOKIES } from "../../shared/constants/cookies.js";

const baseOptions: CookieOptions = {
	httpOnly: true,
	sameSite: "lax",
	secure: config.isProduction,
	path: "/",
};

export function setAuthCookies(res: Response, tokens: AuthTokens) {
	res.cookie(COOKIES.ACCESS_TOKEN, tokens.accessToken, {
		...baseOptions,
		maxAge: config.accessTokenTtlMs,
	});
	res.cookie(COOKIES.REFRESH_TOKEN, tokens.refreshToken, {
		...baseOptions,
		maxAge: config.refreshTokenTtlMs,
	});
}

export function clearAuthCookies(res: Response) {
	res.clearCookie(COOKIES.ACCESS_TOKEN, baseOptions);
	res.clearCookie(COOKIES.REFRESH_TOKEN, baseOptions);
}

export function getAccessToken(req: Request): string | undefined {
	const token = req.cookies?.[COOKIES.ACCESS_TOKEN];
	return typeof token === "string" ? token : undefined;
}

export function getRefreshToken(req: Request): string | undefined {
	const token = req.cookies?.[COOKIES.REFRESH_TOKEN];
	return typeof token === "string" ? token : undefined;
}
