import argon2 from "argon2";
import type { PasswordHasherContract } from "../services/auth/auth.types.js";

export function createPasswordHasher(pepper: Buffer): PasswordHasherContract {
	return {
		hashPassword(password) {
			return argon2.hash(password, {
				type: argon2.argon2id,
				memoryCost: 19456,
				timeCost: 2,
				parallelism: 1,
				secret: pepper,
			});
		},

		verifyPassword(hash, password) {
			return argon2.verify(hash, password, { secret: pepper });
		},
	};
}
