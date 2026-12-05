import type { Post } from "./entity.js";

export type NewPost = Omit<Post, "id">;

export interface PostRepositoryContract {
	getAll: () => Promise<Post[]>;
	getById: (id: number) => Promise<Post | null>;
	createPost: (data: NewPost) => Promise<Post>;
}
