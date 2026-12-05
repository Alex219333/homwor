import { AUTH_ERRORS } from "../../shared/constants/errors.js";
import type {
	AuthServiceContract,
	AuthServiceDependencies,
} from "./auth.types.js";

export function createAuthService(
	dependencies: AuthServiceDependencies,
): AuthServiceContract {
	const {
		repository,
		refreshSessionRepository,
		passwordHasher,
		tokenHasher,
		refreshTokenTtlMs,
	} = dependencies;

	return {
		async register(data) {
			const passwordHash = await passwordHasher.hashPassword(data.password);

			const user = await repository.createUser({
				username: data.username.trim(),
				email: data.email.trim(),
				passwordHash,
			});

			return { id: user.id, username: user.username, email: user.email };
		},

		async login(data) {
			const user = await repository.getUserByEmail(data.email.trim());

			if (
				!user ||
				!(await passwordHasher.verifyPassword(user.passwordHash, data.password))
			) {
				throw new Error(AUTH_ERRORS.INVALID_CREDENTIALS);
			}

			const refreshToken = tokenHasher.signRefreshToken(user.id);

			await refreshSessionRepository.create({
				userId: user.id,
				tokenHash: tokenHasher.hashRefreshToken(refreshToken),
				expiresAt: new Date(Date.now() + refreshTokenTtlMs),
			});

			return {
				user: { id: user.id, username: user.username, email: user.email },
				accessToken: tokenHasher.signAccessToken(user.id),
				refreshToken,
			};
		},

		async refresh(refreshToken) {
			const userId = tokenHasher.verifyRefreshToken(refreshToken);
			const oldHash = tokenHasher.hashRefreshToken(refreshToken);

			const session = await refreshSessionRepository.getByHash(oldHash);

			if (!session || session.userId !== userId) {
				throw new Error(AUTH_ERRORS.INVALID_REFRESH_TOKEN);
			}

			if (session.expiresAt.getTime() <= Date.now()) {
				await refreshSessionRepository.delete(oldHash);
				throw new Error(AUTH_ERRORS.INVALID_REFRESH_TOKEN);
			}

			const newRefreshToken = tokenHasher.signRefreshToken(userId);

			const updated = await refreshSessionRepository.update(
				oldHash,
				tokenHasher.hashRefreshToken(newRefreshToken),
				new Date(Date.now() + refreshTokenTtlMs),
			);

			if (!updated) {
				throw new Error(AUTH_ERRORS.INVALID_REFRESH_TOKEN);
			}

			return {
				accessToken: tokenHasher.signAccessToken(userId),
				refreshToken: newRefreshToken,
			};
		},

		async logout(refreshToken) {
			await refreshSessionRepository.delete(
				tokenHasher.hashRefreshToken(refreshToken),
			);
		},

		async me(id) {
			const user = await repository.getUserById(id);

			if (!user) {
				throw new Error(AUTH_ERRORS.UNAUTHORIZED);
			}

			return { id: user.id, username: user.username, email: user.email };
		},
	};
}
