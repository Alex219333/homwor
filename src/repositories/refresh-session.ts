import type { RefreshSessionRepositoryContract } from "../domain/refresh-session/repository.js";
import type { Database } from "../prisma/db.js";

export function createRefreshSessionRepository(
	db: Database,
): RefreshSessionRepositoryContract {
	return {
		async create(data) {
			await db.orm.public.RefreshSession.create(data);
		},

		async getByHash(tokenHash) {
			return db.orm.public.RefreshSession.where({ tokenHash }).first();
		},

		async update(oldHash, newHash, expiresAt) {
			const result = await db.orm.public.RefreshSession.where({
				tokenHash: oldHash,
			}).update({ tokenHash: newHash, expiresAt });

			return Boolean(result);
		},

		async delete(tokenHash) {
			await db.orm.public.RefreshSession.where({ tokenHash }).delete();
		},
	};
}
