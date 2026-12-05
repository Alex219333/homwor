import type { z } from "zod";
import type { loginSchema, registerSchema } from "../schemas/auth.js";
import type { createCategorySchema } from "../schemas/category.js";
import type { idParamsSchema } from "../schemas/common.js";
import type { createPostSchema, postsQuerySchema } from "../schemas/post.js";

export type RegisterBody = z.infer<typeof registerSchema>;
export type LoginBody = z.infer<typeof loginSchema>;
export type CreatePostBody = z.infer<typeof createPostSchema>;
export type CreateCategoryBody = z.infer<typeof createCategorySchema>;
export type IdParams = z.infer<typeof idParamsSchema>;
export type PostsQuery = z.infer<typeof postsQuerySchema>;
