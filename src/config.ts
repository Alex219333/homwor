import "dotenv/config";

function required(name: string): string {
	const value = process.env[name];

	if (!value) {
		throw new Error(`${name} is not defined`);
	}

	return value;
}

function optionalInt(name: string, fallback: number): number {
	const raw = process.env[name];

	if (raw === undefined || raw === "") {
		return fallback;
	}

	const value = Number(raw);

	if (!Number.isSafeInteger(value) || value <= 0) {
		throw new Error(`${name} must be a positive integer`);
	}

	return value;
}

export const config = {
	databaseUrl: required("DATABASE_URL"),
	passwordPepper: Buffer.from(required("PASSWORD_PEPPER"), "hex"),
	jwtAccessSecret: required("JWT_ACCESS_SECRET"),
	jwtRefreshSecret: required("JWT_REFRESH_SECRET"),

	corsOrigin: required("CORS_ORIGIN"),
	serverHost: process.env.SERVER_HOST || "localhost",
	serverPort: optionalInt("SERVER_PORT", 3000),
	isProduction: process.env.NODE_ENV === "production",

	accessTokenTtlMs: 15 * 60 * 1000,
	refreshTokenTtlMs: 7 * 24 * 60 * 60 * 1000,
} as const;

export type Config = typeof config;
