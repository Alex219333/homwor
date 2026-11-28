import type { RefreshSessionRepositoryContract } from "../../domain/refresh-session/repository.js";
import type { PublicUser } from "../../domain/user/entity.js";
import type { UserRepositoryContract } from "../../domain/user/repository.js";

export interface RegisterInput {
	username: string;
	email: string;
	password: string;
}

export interface LoginInput {
	email: string;
	password: string;
}

export interface PasswordHasherContract {
	hashPassword: (password: string) => Promise<string>;
	verifyPassword: (hash: string, password: string) => Promise<boolean>;
}

export interface TokenServiceContract {
	signAccessToken: (userId: number) => string;
	signRefreshToken: (userId: number) => string;
	verifyAccessToken: (token: string) => number;
	verifyRefreshToken: (token: string) => number;
	hashRefreshToken: (token: string) => string;
}

export interface AuthTokens {
	accessToken: string;
	refreshToken: string;
}

// усі залежності сервісу передаються одним об'єктом
export interface AuthServiceDependencies {
	repository: UserRepositoryContract;
	refreshSessionRepository: RefreshSessionRepositoryContract;
	passwordHasher: PasswordHasherContract;
	tokenHasher: TokenServiceContract;
	refreshTokenTtlMs: number;
}

export interface AuthServiceContract {
	register: (data: RegisterInput) => Promise<PublicUser>;
	login: (data: LoginInput) => Promise<{ user: PublicUser } & AuthTokens>;
	refresh: (refreshToken: string) => Promise<AuthTokens>;
	logout: (refreshToken: string) => Promise<void>;
	me: (id: number) => Promise<PublicUser>;
}
