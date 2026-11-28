import { createHash, randomUUID } from "node:crypto";
import jwt from "jsonwebtoken";
import type { TokenServiceContract } from "../services/auth/auth.types.js";
import { AUTH_ERRORS } from "../shared/constants/errors.js";

export interface TokenHasherOptions {
	accessSecret: string;
	refreshSecret: string;
	accessTtlMs: number;
	refreshTtlMs: number;
}

export function createTokenHasher(
	options: TokenHasherOptions,
): TokenServiceContract {
	const { accessSecret, refreshSecret, accessTtlMs, refreshTtlMs } = options;

	return {
		signAccessToken(userId) {
			return jwt.sign({}, accessSecret, {
				algorithm: "HS256",
				subject: String(userId),
				expiresIn: accessTtlMs / 1000,
			});
		},

		signRefreshToken(userId) {
			return jwt.sign({ type: "refresh" }, refreshSecret, {
				algorithm: "HS256",
				subject: String(userId),
				expiresIn: refreshTtlMs / 1000,
				jwtid: randomUUID(),
			});
		},

		verifyAccessToken(token) {
			try {
				const payload = jwt.verify(token, accessSecret, {
					algorithms: ["HS256"],
				});

				if (typeof payload === "string" || typeof payload.sub !== "string") {
					throw new Error();
				}

				return Number(payload.sub);
			} catch {
				throw new Error(AUTH_ERRORS.INVALID_ACCESS_TOKEN);
			}
		},

		verifyRefreshToken(token) {
			try {
				const payload = jwt.verify(token, refreshSecret, {
					algorithms: ["HS256"],
				});

				if (
					typeof payload === "string" ||
					typeof payload.sub !== "string" ||
					payload.type !== "refresh"
				) {
					throw new Error();
				}

				return Number(payload.sub);
			} catch {
				throw new Error(AUTH_ERRORS.INVALID_REFRESH_TOKEN);
			}
		},

		hashRefreshToken(token) {
			return createHash("sha256").update(token).digest("hex");
		},
	};
}
