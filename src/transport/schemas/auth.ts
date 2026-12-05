import { z } from "zod";

const email = z
	.string()
	.trim()
	.max(254, "Email is too long")
	.pipe(z.email("Invalid email"));

export const registerSchema = z.object({
	username: z
		.string()
		.trim()
		.min(2, "Username must be at least 2 characters")
		.max(30, "Username must be at most 30 characters"),
	email,
	password: z
		.string()
		.min(6, "Password must be at least 6 characters")
		.max(128, "Password must be at most 128 characters"),
});

export const loginSchema = z.object({
	email,
	password: z.string().min(1, "Password is required").max(128),
});
