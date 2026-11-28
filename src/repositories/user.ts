import type { UserRepositoryContract } from "../domain/user/repository.js";
import type { Database } from "../prisma/db.js";
import { AUTH_ERRORS } from "../shared/constants/errors.js";

// код помилки postgres для порушення unique
const UNIQUE_VIOLATION = "23505";

export function createUserRepository(db: Database): UserRepositoryContract {
	return {
		async createUser(data) {
			try {
				return await db.orm.public.User.create(data);
			} catch (error) {
				if (
					error instanceof Error &&
					"sqlState" in error &&
					error.sqlState === UNIQUE_VIOLATION
				) {
					throw new Error(AUTH_ERRORS.EMAIL_ALREADY_USED);
				}
				throw error;
			}
		},

		async getUserByEmail(email) {
			return db.orm.public.User.where({ email }).first();
		},

		async getUserById(id) {
			return db.orm.public.User.where({ id }).first();
		},
	};
}
